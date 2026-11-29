import { describe, expect, it } from "vitest";
import { splitWhoWeAreCopy } from "./who-we-are-copy";

const COPY =
  "YEP!@Brown (Young Entrepreneurs Program at Brown University) connects Brown University's resources with Providence's next generation of entrepreneurs. Through free incubators which include guest lectures, hands-on workshops, and mentorship, local high school students build the knowledge, confidence, and skills to launch their own ventures. YEP!@Brown fosters a positive and accessible environment, empowering young founders from all backgrounds.";

describe("splitWhoWeAreCopy", () => {
  it("uses the first sentence as the lead and the rest as paragraphs", () => {
    const { lead, paragraphs } = splitWhoWeAreCopy(COPY);

    expect(lead).toBe(
      "YEP!@Brown (Young Entrepreneurs Program at Brown University) connects Brown University's resources with Providence's next generation of entrepreneurs.",
    );
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]).toContain("Through free incubators");
    expect(paragraphs[1]).toContain("fosters a positive and accessible environment");
  });

  it("keeps YEP!@Brown intact and ignores lowercase continuations", () => {
    expect(splitWhoWeAreCopy("YEP!@Brown is free. Second sentence.")).toEqual({
      lead: "YEP!@Brown is free.",
      paragraphs: ["Second sentence."],
    });

    // "e.g." is followed by lowercase, so it is not treated as a sentence break.
    expect(splitWhoWeAreCopy("Free help, e.g. workshops, every term.")).toEqual({
      lead: "Free help, e.g. workshops, every term.",
      paragraphs: [],
    });
  });

  it("keeps a single sentence as the whole lead", () => {
    expect(splitWhoWeAreCopy("Just one sentence")).toEqual({
      lead: "Just one sentence",
      paragraphs: [],
    });
  });

  it("collapses whitespace and newlines", () => {
    expect(splitWhoWeAreCopy("  First one.  \n\n  Second one.  ")).toEqual({
      lead: "First one.",
      paragraphs: ["Second one."],
    });
  });

  it("returns empty copy for blank input", () => {
    expect(splitWhoWeAreCopy("   ")).toEqual({ lead: "", paragraphs: [] });
  });
});
