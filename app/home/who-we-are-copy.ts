// The Who We Are section gets one long CMS text field, but the design gives its first sentence
// display treatment. Splitting it here keeps that editorial decision out of the component and
// testable, and still renders sensibly when an editor writes a single sentence (or several).

// Only break after terminal punctuation followed by whitespace and a likely sentence opener
// (capital, digit, or quote). That keeps "YEP!@Brown" and sentences that continue with a
// lowercase word ("…, e.g. workshops") together; the trade-off is that a sentence starting
// with a lowercase letter will join the previous one.
const SENTENCE_BREAK = /(?<=[.!?])\s+(?=[A-Z0-9"“(])/;

export type WhoWeAreCopy = {
  lead: string;
  paragraphs: string[];
};

/** First sentence as the lead, the remaining sentences as body paragraphs. */
export function splitWhoWeAreCopy(description: string): WhoWeAreCopy {
  const text = description.trim().replace(/\s+/g, " ");
  if (!text) return { lead: "", paragraphs: [] };

  const [lead, ...rest] = text.split(SENTENCE_BREAK);

  return {
    lead,
    paragraphs: rest.map((paragraph) => paragraph.trim()).filter(Boolean),
  };
}
