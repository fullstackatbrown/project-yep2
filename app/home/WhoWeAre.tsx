import Image from "next/image";
import Link from "next/link";
import type { HomeImage } from "./home-types";
import { splitWhoWeAreCopy } from "./who-we-are-copy";

type Props = {
  description: string;
  image: HomeImage | null;
};

/**
 * "Who We Are" as an editorial statement rather than a wall of body copy: the CMS paragraph's
 * first sentence becomes the display lead, the rest reads as supporting text, and the photo sits
 * beside it. On phones the photo moves between the lead and the supporting text so the section
 * never becomes one uninterrupted block.
 */
export default function WhoWeAre({ description, image }: Props) {
  const { lead, paragraphs } = splitWhoWeAreCopy(description);
  if (!lead) return null;

  return (
    <section aria-labelledby="who-we-are-heading" className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-12">
        {/* This section sits just under the hero, so it is always partly on screen at load.
            A scroll-triggered reveal would mean hiding content the visitor can already see, so
            it plays a one-time entrance instead. Pure CSS: no flash, and it still runs when the
            page is loaded without JavaScript. */}
        <div className="animate-reveal-up-slow motion-reduce:animate-none">
          <div
            className={`grid gap-8 lg:items-start ${
              image
                ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:gap-x-20"
                : "max-w-3xl"
            }`}
          >
            <div className="lg:col-start-1 lg:row-start-1">
              <h2
                id="who-we-are-heading"
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-yep-navy"
              >
                Who We Are
              </h2>
              <p className="mt-3 text-balance text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-yep-navy md:text-[28px] lg:text-[32px]">
                {lead}
              </p>
            </div>

            {image && (
              <figure className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
                {/* Yellow block peeking out behind the photo. Offset left/bottom so it can never
                    widen the page on small screens. */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 h-full w-full rounded-3xl bg-yep-yellow"
                />
                <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-neutral-100 ring-1 ring-black/5 lg:aspect-square">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                  />
                </div>
              </figure>
            )}

            <div className={image ? "lg:col-start-1 lg:row-start-2" : undefined}>
              {paragraphs.length > 0 && (
                <div className="space-y-4 text-base leading-relaxed text-yep-ink/75 md:text-[17px]">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}

              <Link
                href="/about"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-yep-navy underline decoration-yep-yellow decoration-2 underline-offset-4 transition hover:decoration-yep-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yep-navy"
              >
                Learn more
                <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
