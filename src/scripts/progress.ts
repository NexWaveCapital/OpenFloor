/**
 * Lesson progress, kept only in this browser (localStorage). There are no accounts, so
 * nothing leaves the reader's device.
 */
const KEY = 'ofa:completed';

export function getCompleted(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(raw) ? raw.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function setCompleted(id: string, done: boolean): boolean {
  const all = getCompleted();
  if (done) all.add(id);
  else all.delete(id);
  try {
    localStorage.setItem(KEY, JSON.stringify([...all]));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing stored */
  }
}

/** Marks completed lessons anywhere on the page. */
export function applyProgress(root: ParentNode = document) {
  const done = getCompleted();
  root.querySelectorAll<HTMLElement>('[data-progress-id]').forEach((el) => {
    el.toggleAttribute('data-done', done.has(el.dataset.progressId ?? ''));
  });
  root.querySelectorAll<HTMLElement>('[data-path-progress]').forEach((el) => {
    const ids = (el.dataset.pathProgress ?? '').split(' ').filter(Boolean);
    const n = ids.filter((id) => done.has(id)).length;
    el.textContent = n > 0 ? ` · ${n} completed` : '';
  });
  root.querySelectorAll<HTMLElement>('[data-progress-total]').forEach((el) => {
    el.textContent = String(done.size);
  });
}
