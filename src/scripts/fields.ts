/**
 * Shared by the calculators, for people who hear the page instead of seeing it. Ties hints and error messages
 * to the fields they belong to, and reads out new results with their labels once the typing pauses.
 */
let count = 0;

/** Adds or removes `note` from the elements that describe `control`. */
function describe(control: Element, note: HTMLElement, on: boolean) {
  note.id ||= `field-note-${++count}`;
  const ids = new Set((control.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean));
  if (on) ids.add(note.id);
  else ids.delete(note.id);
  if (ids.size) control.setAttribute('aria-describedby', [...ids].join(' '));
  else control.removeAttribute('aria-describedby');
}

export function linkHints(root: ParentNode = document) {
  root.querySelectorAll('.field').forEach((field) => {
    const hint = field.querySelector<HTMLElement>('.hint');
    const control = field.querySelector('input, select, textarea');
    if (hint && control) describe(control, hint, true);
  });
}

/** Marks a field as wrong or right, and points it at the message that says what to fix. */
export function markInvalid(control: Element, bad: boolean, error: HTMLElement) {
  control.setAttribute('aria-invalid', String(bad));
  describe(control, error, bad);
}

/** Shows an error message, or hides it when `text` is null. The same text twice would be read out on every key press. */
export function showError(error: HTMLElement, text: string | null) {
  error.hidden = text === null;
  if (error.textContent !== (text ?? '')) error.textContent = text ?? '';
}

const words = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

/** What to say about a results list (its first four results) or a sentence. */
export function summary(el: Element): string {
  if (el.tagName !== 'DL') return words(el);
  return [...el.querySelectorAll('dt')]
    .slice(0, 4)
    .map((dt) => `${words(dt)}: ${words(dt.nextElementSibling)}`)
    .join('. ');
}

/** Reads out each [data-announce] element after the reader has changed something. */
export function announceResults(root: ParentNode = document, wait = 700) {
  const sources = [...root.querySelectorAll('[data-announce]')];
  if (!sources.length) return;
  const status = document.createElement('p');
  status.className = 'visually-hidden';
  status.setAttribute('role', 'status');
  sources[0]!.after(status);
  let used = false;
  let timer: number | undefined;
  for (const type of ['input', 'change', 'click']) root.addEventListener(type, () => (used = true), { capture: true });
  const observer = new MutationObserver(() => {
    if (!used) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => (status.textContent = sources.map(summary).join('. ')), wait);
  });
  for (const el of sources) observer.observe(el, { subtree: true, childList: true, characterData: true });
}
