/**
 * Self-check quizzes at the end of lessons. Questions are written with the right answer first
 * (src/data/quizzes/<section>.ts) and put in a fixed, mixed order here, so the position of the
 * answer gives nothing away and stays the same on every build.
 */
import { rng } from './marketdata';

export interface QuizItem {
  /** The question. */
  q: string;
  /** The right answer. */
  a: string;
  /** Two or three plausible wrong answers. */
  x: string[];
  /** Why the right answer is right, shown after checking. */
  why: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  why: string;
}

/** Small string hash (FNV-1a), used to seed the order of the options. */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

export function arrange(items: QuizItem[], id: string): QuizQuestion[] {
  return items.map((item, n) => {
    const rand = rng(hash(`${id}#${n}#${item.q}`));
    const options = [item.a, ...item.x];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [options[i], options[j]] = [options[j]!, options[i]!];
    }
    return { question: item.q, options, answer: options.indexOf(item.a), why: item.why };
  });
}
