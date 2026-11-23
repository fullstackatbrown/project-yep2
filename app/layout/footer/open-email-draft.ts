/** Opens the visitor's email app. Separate from ContactForm so tests can replace it. */
export function openEmailDraft(mailtoUrl: string) {
  window.location.href = mailtoUrl;
}
