import { SITE } from './seo/site';

/** How long a button shows its busy state while handing a message to the email app. */
export const MAIL_HANDOFF_MS = 700;

/**
 * The site has no backend: forms open the visitor's email app with a message
 * to SITE.email. There is no completion event for this, so callers show a
 * short busy state (MAIL_HANDOFF_MS) and then a confirmation.
 */
export function openMailto(doc: Document, subject: string, body: string): void {
  doc.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
