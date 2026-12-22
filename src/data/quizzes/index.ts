/**
 * Self-check questions for every published lesson, by lesson id ("section/slug"). A lesson without
 * an entry fails tests/quizzes.test.ts. Write the right answer in `a`; src/lib/quiz.ts mixes the order.
 */
import type { CurriculumSectionId } from '../sections';
import { arrange, type QuizItem, type QuizQuestion } from '../../lib/quiz';
import { foundations } from './foundations';
import { futures } from './futures';
import { futuresMarkets } from './futures-markets';
import { options } from './options';
import { optionsAdvanced } from './options-advanced';
import { psychology } from './psychology';
import { riskManagement } from './risk-management';
import { stocks } from './stocks';
import { stocksAdvanced } from './stocks-advanced';
import { strategies } from './strategies';
import { technicalAnalysis } from './technical-analysis';

export const quizzes: Record<CurriculumSectionId, Record<string, QuizItem[]>> = {
  stocks: { ...stocks, ...stocksAdvanced },
  options: { ...options, ...optionsAdvanced },
  futures: { ...futures, ...futuresMarkets },
  foundations,
  'technical-analysis': technicalAnalysis,
  strategies,
  'risk-management': riskManagement,
  psychology,
};

/** The quiz for a lesson, options in their published order, or an empty list. */
export function quizFor(lessonId: string): QuizQuestion[] {
  const [section = '', slug = ''] = lessonId.split('/');
  const items = quizzes[section as CurriculumSectionId]?.[slug];
  return items ? arrange(items, lessonId) : [];
}
