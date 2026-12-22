/**
 * Lesson progress and quiz scores, kept only in this browser (localStorage). There are no accounts,
 * so nothing leaves the reader's device unless they save a progress file themselves.
 */
const KEY = 'ofa:completed';
const QUIZ_KEY = 'ofa:quiz';

export interface QuizScore {
  score: number;
  total: number;
}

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
  return write(KEY, [...all]);
}

export function getQuizScores(): Record<string, QuizScore> {
  try {
    return cleanScores(JSON.parse(localStorage.getItem(QUIZ_KEY) ?? '{}'));
  } catch {
    return {};
  }
}

/** Keeps the best score for a lesson. A quiz whose length has changed starts afresh. */
export function saveQuizScore(id: string, score: number, total: number): boolean {
  const all = getQuizScores();
  const old = all[id];
  if (!old || old.total !== total || score > old.score) all[id] = { score, total };
  return write(QUIZ_KEY, all);
}

export function clearProgress() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(QUIZ_KEY);
  } catch {
    /* nothing stored */
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* Progress files: a small JSON file the reader can save and open on another device. */

const LESSON_ID = /^[a-z-]+\/[a-z0-9-]+$/;
export const PROGRESS_FORMAT = 'openfloor-progress';

export interface Progress {
  completed: string[];
  quizzes: Record<string, QuizScore>;
}

function cleanScores(raw: unknown): Record<string, QuizScore> {
  const out: Record<string, QuizScore> = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [id, v] of Object.entries(raw as Record<string, Partial<QuizScore> | null>)) {
    const { score, total } = v ?? {};
    if (LESSON_ID.test(id) && Number.isInteger(score) && Number.isInteger(total) && score! >= 0 && total! > 0 && score! <= total! && total! <= 50) {
      out[id] = { score: score!, total: total! };
    }
  }
  return out;
}

export function progressFile(progress: Progress, saved: Date): string {
  return JSON.stringify({ format: PROGRESS_FORMAT, version: 1, saved: saved.toISOString(), ...progress }, null, 2);
}

/** Reads a progress file. Returns null if it is not one; unknown or malformed entries are dropped. */
export function readProgressFile(text: string): Progress | null {
  try {
    const raw = JSON.parse(text);
    if (raw?.format !== PROGRESS_FORMAT || !Array.isArray(raw.completed)) return null;
    const completed = [...new Set<string>(raw.completed.filter((x: unknown) => typeof x === 'string' && LESSON_ID.test(x)))];
    return { completed, quizzes: cleanScores(raw.quizzes) };
  } catch {
    return null;
  }
}

/** Adds a file's progress to what is already here: completed lessons are combined, best scores kept. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const quizzes = { ...a.quizzes };
  for (const [id, s] of Object.entries(b.quizzes)) {
    const old = quizzes[id];
    if (!old || s.score / s.total > old.score / old.total) quizzes[id] = s;
  }
  return { completed: [...new Set([...a.completed, ...b.completed])], quizzes };
}

export function getProgress(): Progress {
  return { completed: [...getCompleted()], quizzes: getQuizScores() };
}

export function setProgress(p: Progress): boolean {
  return write(KEY, p.completed) && write(QUIZ_KEY, p.quizzes);
}

/** Writes a count and, when the word after it has a singular in data-one, picks the right form. */
function showCount(el: HTMLElement, n: number) {
  el.textContent = String(n);
  const word = el.nextElementSibling as HTMLElement | null;
  if (!word?.dataset.one) return;
  word.dataset.many ??= word.textContent ?? '';
  word.textContent = n === 1 ? word.dataset.one : word.dataset.many;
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
  root.querySelectorAll<HTMLElement>('[data-progress-total]').forEach((el) => showCount(el, done.size));
  const quizTotal = root.querySelectorAll<HTMLElement>('[data-quiz-total]');
  if (quizTotal.length) {
    const n = Object.keys(getQuizScores()).length;
    quizTotal.forEach((el) => showCount(el, n));
  }
}
