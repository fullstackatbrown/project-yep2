// Shared section heading: the small Who We Are label or the larger events heading.
// Keeping the eyebrow here means the two home page headings share one rhythm.

type Props = {
  eyebrow?: string;
  title: string;
  size?: "sm" | "md";
  /** Optional id, for sections that point aria-labelledby at the heading. */
  id?: string;
};

export default function SectionHeading({ eyebrow, title, size = "sm", id }: Props) {
  if (size === "sm") {
    return (
      <h2 id={id} className="text-lg font-medium text-yep-ink">
        {title}
      </h2>
    );
  }

  return (
    <>
      {eyebrow && (
        <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-yep-navy">
          <span aria-hidden="true" className="h-0.75 w-6 rounded-full bg-yep-yellow" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-2.5 text-[26px] font-bold leading-[1.1] tracking-[-0.02em] text-yep-ink md:text-[32px]"
      >
        {title}
      </h2>
    </>
  );
}
