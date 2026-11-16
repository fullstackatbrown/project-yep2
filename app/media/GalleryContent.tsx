"use client";
/**
 * The interactive part of the media page (app/media/page.tsx renders everything else).
 *
 * File Breakdown:
 *   - Icons                small inline SVGs used below
 *   - PhotoOrPlaceholder   an image, or a gray placeholder box when there's no image yet
 *   - AlbumCard            one album in the "Albums" grid
 *   - StudentBadge         the "Student business" badge + its contact pop-out card
 *   - PhotoTile            one photo in the "Now viewing" grid
 *   - PhotoDialog          the enlarged photo view with previous/next buttons
 *   - GalleryContent       puts it all together and holds the state (filters, selected album, etc.)
 *
 * Data comes in as props from page.tsx (fetched from Cosmic); see media-types.ts for its shape.
 *
 * Mobile: filters scroll sideways in one row, the student contact card opens as a bottom sheet,
 * and the enlarged view can be swiped left/right.
 */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { outlineButton } from "../layout/shared/buttons";
import type { Album, MediaImage, Photo, StudentContact } from "./media-types";

// ---------- Constants ----------

// Same content width + side padding as the Header, Footer and home page.
const container = "mx-auto max-w-7xl px-4 md:px-12";

// Values of the filters when nothing is filtered out.
const ALL_CATEGORIES = "All";
const ALL_YEARS = "All years";

// Photos shown per batch in "Now viewing"; the "Show more" button reveals the next batch.
const PAGE_SIZE = 12;

// Tile height for each Photo["shape"] in the masonry grid.
const shapeStyle: Record<Photo["shape"], string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

// How far (px) a finger must move sideways in the enlarged view to count as a swipe.
const SWIPE_DISTANCE = 50;

// Shared look for the category filter buttons and the Year dropdown.
// Taller on phones (min-h-10) so they're easy to tap; slimmer from md up.
const pillBase =
  "min-h-10 rounded-lg border-2 px-3 py-1.5 text-sm font-medium md:min-h-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy motion-reduce:transition-none";

// Square navy buttons used for previous/next in the enlarged photo view.
const navButton =
  "flex h-11 w-11 items-center justify-center rounded-lg bg-yep-navy text-white transition-colors hover:bg-yep-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy motion-reduce:transition-none";

// Text links inside the student contact card.
const contactLink = "flex items-center gap-2 text-yep-navy hover:underline";

// ---------- Icons ----------
// Decorative only (aria-hidden): the text next to each icon already says what it is.

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4V9.75Z" />
    </svg>
  );
}

function ShoppingBagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 9h16l-1 11H5L4 9Z" />
      <path d="M9 9V7a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

// Same triangle arrows as the marketplace carousel buttons.
function ArrowLeftIcon() {
  return (
    <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
      <path d="M9 2 2 10 9 18Z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="12" height="20" viewBox="0 0 12 20" fill="currentColor" aria-hidden="true">
      <path d="M3 2 10 10 3 18Z" />
    </svg>
  );
}

// ---------- Components ----------

type PhotoOrPlaceholderProps = {
  image: MediaImage | null;
  // Text shown in the placeholder box, e.g. "[Cover photo]"
  label: string;
  // Tells Next.js how wide the image is displayed so it can pick a good file size
  sizes: string;
  // Show the whole photo (letterboxed) instead of cropping it to fill the box
  contain?: boolean;
};

/**
 * Shows the image, or a labeled placeholder box while photos are still being collected.
 * The parent must be `relative` with a set size, since the image fills it.
 */
function PhotoOrPlaceholder({ image, label, sizes, contain = false }: PhotoOrPlaceholderProps) {
  if (image) {
    return (
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes={sizes}
        className={contain ? "object-contain" : "object-cover"}
      />
    );
  }

  return (
    <span className="absolute inset-0 flex items-center justify-center text-xs text-neutral-500">
      {label}
    </span>
  );
}

type AlbumCardProps = {
  album: Album;
  // The album currently shown in "Now viewing"; gets a navy border
  selected: boolean;
  onSelect: () => void;
};

/**
 * One album in the grid. Clicking it loads its photos into the "Now viewing" section below.
 */
function AlbumCard({ album, selected, onSelect }: AlbumCardProps) {
  const borderStyle = selected
    ? "border-yep-navy"
    : "border-yep-beige hover:border-yep-yellow-300";

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`overflow-hidden rounded-2xl border-2 bg-white text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy motion-reduce:transition-none ${borderStyle}`}
    >
      {/* Cover photo with the category tag in the corner */}
      <div className="relative aspect-[16/10] w-full bg-neutral-100">
        <PhotoOrPlaceholder
          image={album.cover}
          label="[Cover photo]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute left-3 top-3 rounded-full bg-yep-dark-yellow px-2.5 py-0.5 text-xs font-medium text-yep-navy">
          {album.category}
        </span>
      </div>

      <div className="px-4 py-3">
        <h3 className="text-lg font-bold text-yep-navy">{album.title}</h3>
        <p className="text-xs text-neutral-600">
          {album.photos.length} photos{album.season && ` · ${album.season}`}
        </p>
      </div>
    </button>
  );
}

type StudentBadgeProps = {
  student: StudentContact;
};

/**
 * The "Student business" badge on a photo. Clicking it opens a small card with the student's
 * contact info. Any contact field that's missing (null) is left out of the card.
 * The card closes when you click the badge again, press Escape, or click anywhere outside it.
 *
 * On phones the card is a bottom sheet fixed to the bottom of the screen, because a tile in the
 * 2-column grid is narrower than the card (it would run off the screen). From `sm` up it drops
 * down under the badge instead.
 */
function StudentBadge({ student }: StudentBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Wraps the badge + card, so we can tell whether a click happened inside or outside them
  const wrapperRef = useRef<HTMLDivElement>(null);

  // While the card is open, listen for clicks outside it and the Escape key to close it.
  // The returned function removes the listeners again when the card closes.
  useEffect(() => {
    if (!isOpen) return;

    function closeIfClickedOutside(event: PointerEvent) {
      const clickedInside = wrapperRef.current?.contains(event.target as Node);
      if (!clickedInside) setIsOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    // pointerdown covers mouse clicks and finger taps
    document.addEventListener("pointerdown", closeIfClickedOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeIfClickedOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    // Raised above the other tiles while open, so later tiles' badges can't cover the card
    <div
      ref={wrapperRef}
      className={`absolute right-2 top-2 flex flex-col items-end md:right-3 md:top-3 ${isOpen ? "z-40" : "z-10"}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        className="min-h-8 rounded-full bg-yep-navy px-3 py-1 text-xs font-medium text-white md:min-h-0 md:px-2.5 md:py-0.5 transition-colors hover:bg-yep-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
      >
        Student business
      </button>

      {isOpen && (
        <div
          className="fixed inset-x-4 bottom-4 rounded-xl border border-yep-yellow-100 bg-white p-4 text-left shadow-2xl sm:static sm:mt-2 sm:w-56 sm:shadow-lg"
        >
          <p className="font-bold text-yep-navy">{student.name}</p>
          <p className="text-sm text-neutral-600">{student.business}</p>

          {/* Links are spaced further apart on phones so they're easy to tap */}
          <ul className="mt-3 space-y-3 text-sm sm:space-y-2">
            {student.email && (
              <li>
                <a href={`mailto:${student.email}`} className={contactLink}>
                  <MailIcon />
                  <span className="truncate">{student.email}</span>
                </a>
              </li>
            )}

            {student.linkedin && (
              <li>
                {/* Opens in a new tab; noopener/noreferrer is the standard safety setting for that */}
                <a href={student.linkedin} target="_blank" rel="noopener noreferrer" className={contactLink}>
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </li>
            )}

            {student.marketplaceSlug && (
              <li>
                {/* The marketplace page reads ?business=<slug> and opens its carousel on that business */}
                <Link
                  href={`/marketplace?business=${encodeURIComponent(student.marketplaceSlug)}`}
                  className={contactLink}
                >
                  <ShoppingBagIcon />
                  View in Marketplace
                </Link>
              </li>
            )}
          </ul>

          {/* The bottom sheet covers part of the page, so give phones an obvious way to close it */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="mt-4 min-h-10 w-full rounded-lg border-2 border-yep-navy text-sm font-medium uppercase tracking-wide text-yep-navy sm:hidden"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

type PhotoTileProps = {
  photo: Photo;
  // 1-based position in the album, used in the placeholder text and the screen reader label
  number: number;
  onOpen: () => void;
};

/**
 * One photo in the "Now viewing" grid. Clicking the photo opens the enlarged view.
 * The student badge (if any) sits on top as a separate button, because a button can't be
 * placed inside another button.
 */
function PhotoTile({ photo, number, onOpen }: PhotoTileProps) {
  const screenReaderLabel = photo.image
    ? `Enlarge photo ${number}: ${photo.image.alt}`
    : `Enlarge photo ${number}`;

  return (
    // No overflow-hidden on this outer box, so the contact card can extend past the tile's edges.
    // `break-inside-avoid` stops a tile from being split across two columns.
    <div className={`relative mb-3 break-inside-avoid rounded-2xl bg-neutral-100 md:mb-4 ${shapeStyle[photo.shape]}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={screenReaderLabel}
        className="absolute inset-0 overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yep-navy"
      >
        {photo.image ? (
          <Image
            src={photo.image.url}
            alt={photo.image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
          />
        ) : (
          <span className="absolute left-3 top-3 text-xs text-neutral-500">[Photo {number}]</span>
        )}

        {photo.caption && (
          <span className="absolute inset-x-0 bottom-0 bg-yep-navy/90 px-3 py-2 text-left text-xs text-white">
            {photo.caption}
          </span>
        )}
      </button>

      {photo.student && <StudentBadge student={photo.student} />}
    </div>
  );
}

type PhotoDialogProps = {
  // All photos in the current album (including ones not yet revealed by "Show more")
  photos: Photo[];
  // Which photo is enlarged, or null when the dialog is closed
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Enlarged photo view. Uses the browser's built-in <dialog> element, which already keeps
 * keyboard focus inside the dialog and closes on Escape.
 * Previous/next wrap around: "next" on the last photo goes back to the first.
 * Besides the buttons, you can swipe left/right on the photo or use the arrow keys.
 */
function PhotoDialog({ photos, index, onChange, onClose }: PhotoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Where the current swipe started, or null when no finger is down
  const swipeStartX = useRef<number | null>(null);

  // A <dialog> is opened and closed by calling its methods, not with a prop,
  // so keep it in sync with `index` whenever that changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const shouldBeOpen = index !== null;
    if (shouldBeOpen && !dialog.open) dialog.showModal();
    if (!shouldBeOpen && dialog.open) dialog.close();
  }, [index]);

  const photo = index !== null ? photos[index] : null;
  const count = photos.length;

  // The `+ count` keeps the result positive when going back from the first photo.
  function showPrevious(current: number) {
    onChange((current - 1 + count) % count);
  }

  function showNext(current: number) {
    onChange((current + 1) % count);
  }

  // Clicking the dark backdrop counts as a click on the <dialog> element itself
  // (clicks on the content inside have a different target), so close in that case.
  function closeIfBackdropClicked(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) onClose();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (index === null) return;
    if (event.key === "ArrowLeft") showPrevious(index);
    if (event.key === "ArrowRight") showNext(index);
  }

  function startSwipe(event: React.TouchEvent) {
    swipeStartX.current = event.touches[0].clientX;
  }

  // Swiping left shows the next photo and swiping right the previous one, like a phone's photo app.
  function endSwipe(event: React.TouchEvent) {
    const startX = swipeStartX.current;
    swipeStartX.current = null;
    if (startX === null || index === null) return;

    const distance = event.changedTouches[0].clientX - startX;
    if (distance <= -SWIPE_DISTANCE) showNext(index);
    if (distance >= SWIPE_DISTANCE) showPrevious(index);
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={closeIfBackdropClicked}
      onKeyDown={handleKeyDown}
      aria-label="Enlarged photo"
      // max-h + overflow keep the whole dialog reachable on a phone held sideways
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-black/70"
    >
      {photo && index !== null && (
        <div className="p-3 md:p-6">
          {/* Height is capped so the buttons below stay on screen; the full photo is shown (not cropped).
              touch-pan-y lets the page scroll vertically while we handle sideways swipes. */}
          <div
            onTouchStart={startSwipe}
            onTouchEnd={endSwipe}
            className="relative aspect-[4/3] max-h-[65dvh] w-full touch-pan-y overflow-hidden rounded-xl bg-neutral-100"
          >
            <PhotoOrPlaceholder
              image={photo.image}
              label={`[Photo ${index + 1}]`}
              sizes="(min-width: 768px) 56rem, 100vw"
              contain
            />
          </div>

          {/* Previous button | caption, credit and "3 / 24" | Next button */}
          <div className="mt-3 flex items-center justify-between gap-3 md:mt-4 md:gap-4">
            <button type="button" aria-label="Previous photo" onClick={() => showPrevious(index)} className={navButton}>
              <ArrowLeftIcon />
            </button>

            <div className="min-w-0 text-center">
              {photo.caption && <p className="text-sm text-yep-ink">{photo.caption}</p>}
              {photo.credit && <p className="text-xs text-neutral-500">Photo: {photo.credit}</p>}
              <p className="text-xs text-neutral-500">
                {index + 1} / {count}
              </p>
            </div>

            <button type="button" aria-label="Next photo" onClick={() => showNext(index)} className={navButton}>
              <ArrowRightIcon />
            </button>
          </div>

          <div className="mt-3 flex justify-center md:mt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 px-4 text-sm font-medium uppercase tracking-wide text-yep-navy underline underline-offset-4"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

type Props = {
  albums: Album[];
  // Filter button labels, in order (from media-data.ts)
  categories: string[];
};

/**
 * Renders the "Albums" section (filters + album grid), the "Now viewing" section (the selected
 * album's photos) and the enlarged photo dialog.
 */
export default function GalleryContent({ albums, categories }: Props) {
  // Current filter choices
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [year, setYear] = useState(ALL_YEARS);
  // Album shown in "Now viewing"; starts with the first album
  const [selectedId, setSelectedId] = useState(albums[0]?.id);
  // Photo open in the enlarged view, or null when it's closed
  const [enlargedIndex, setEnlargedIndex] = useState<number | null>(null);
  // How many photos of the selected album are visible; grows with "Show more"
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  // The "Now viewing" section, so we can scroll to it when an album is picked
  const viewerRef = useRef<HTMLElement>(null);

  if (albums.length === 0) {
    return <p className={`py-12 ${container}`}>No albums yet. Check back soon.</p>;
  }

  // Every distinct season, for the Year dropdown (Set removes duplicates; blank seasons are skipped)
  const years = [...new Set(albums.map((album) => album.season).filter(Boolean))];

  // Albums that pass both filters
  const visibleAlbums = albums.filter((album) => {
    const matchesCategory = category === ALL_CATEGORIES || album.category === category;
    const matchesYear = year === ALL_YEARS || album.season === year;
    return matchesCategory && matchesYear;
  });

  // Falls back to the first album in case the selected id isn't found
  const selectedAlbum = albums.find((album) => album.id === selectedId) ?? albums[0];
  const totalPhotos = selectedAlbum.photos.length;
  const remainingPhotos = totalPhotos - shownCount;

  function selectAlbum(id: string) {
    setSelectedId(id);
    setShownCount(PAGE_SIZE); // start each album at the first batch again

    // Scroll down to the photos, without animation for people who turned off motion in their OS settings
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewerRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function showMorePhotos() {
    setShownCount((count) => count + PAGE_SIZE);
  }

  return (
    <>
      {/* Albums: filters + album grid. id="albums" is the target of the hero's "Browse Albums" button */}
      <section id="albums" aria-labelledby="albums-heading" className="scroll-mt-24 py-10 md:py-16">
        <div className={container}>
          <h2 id="albums-heading" className="text-3xl font-bold tracking-tight text-yep-navy md:text-4xl">
            Albums
          </h2>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Category filter buttons. On phones they stay in one row that scrolls sideways
                (stretched to the screen edges with -mx-4/px-4) instead of wrapping onto 3 lines. */}
            <div
              role="group"
              aria-label="Filter by program"
              className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
            >
              {[ALL_CATEGORIES, ...categories].map((name) => {
                const isActive = category === name;
                const activeStyle = isActive
                  ? "border-yep-navy bg-yep-dark-yellow text-yep-navy"
                  : "border-yep-beige bg-white text-yep-navy hover:border-yep-dark-yellow";

                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(name)}
                    className={`${pillBase} shrink-0 snap-start whitespace-nowrap ${activeStyle}`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>

            {/* Year filter */}
            <label className="flex items-center gap-3 text-base text-yep-ink md:text-lg">
              Year
              <select
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className={`${pillBase} flex-1 border-yep-beige bg-white text-yep-ink md:flex-none`}
              >
                <option>{ALL_YEARS}</option>
                {years.map((season) => (
                  <option key={season}>{season}</option>
                ))}
              </select>
            </label>
          </div>

          {visibleAlbums.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:mt-8 lg:grid-cols-3">
              {visibleAlbums.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  selected={album.id === selectedAlbum.id}
                  onSelect={() => selectAlbum(album.id)}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-neutral-600">No albums match these filters yet.</p>
          )}
        </div>
      </section>

      {/* Now viewing: the selected album's photos */}
      <section ref={viewerRef} aria-labelledby="viewer-heading" className="scroll-mt-24 bg-yep-cream py-10 md:py-16">
        <div className={container}>
          <p className="text-xs font-medium uppercase tracking-widest text-yep-navy">
            Now viewing · {selectedAlbum.category}
          </p>
          <div className="mt-2 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h2 id="viewer-heading" className="text-3xl font-bold tracking-tight text-yep-navy md:text-4xl">
              {selectedAlbum.title}
            </h2>
            <p className="text-sm text-neutral-600">
              {totalPhotos} photos{selectedAlbum.season && ` · ${selectedAlbum.season}`} ·{" "}
              <span className="md:hidden">Tap</span>
              <span className="hidden md:inline">Click</span> any photo to enlarge
            </p>
          </div>

          {/* Masonry grid: CSS columns stack tiles of different heights top-to-bottom in each
              column, giving the staggered look without measuring any images. */}
          <div className="mt-6 columns-2 gap-3 sm:columns-3 md:mt-8 md:gap-4 lg:columns-4">
            {selectedAlbum.photos.slice(0, shownCount).map((photo, i) => (
              <PhotoTile
                key={photo.id}
                photo={photo}
                number={i + 1}
                onOpen={() => setEnlargedIndex(i)}
              />
            ))}
          </div>

          {remainingPhotos > 0 && (
            <div className="mt-8 flex justify-center">
              <button type="button" onClick={showMorePhotos} className={outlineButton}>
                Show more ({remainingPhotos} left)
              </button>
            </div>
          )}
        </div>
      </section>

      <PhotoDialog
        photos={selectedAlbum.photos}
        index={enlargedIndex}
        onChange={setEnlargedIndex}
        onClose={() => setEnlargedIndex(null)}
      />
    </>
  );
}
