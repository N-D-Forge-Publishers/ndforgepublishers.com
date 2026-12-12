/**
 * After a failed submit, move focus to the first field showing an error so
 * keyboard and screen-reader users land on it (its message is linked via
 * aria-describedby). Waits a tick for the error states to render.
 */
export function focusFirstInvalid(doc: Document, formSelector: string): void {
  setTimeout(() => {
    doc.querySelector<HTMLElement>(`${formSelector} [aria-invalid="true"]`)?.focus();
  });
}
