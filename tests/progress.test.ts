import { describe, expect, it } from 'vitest';
import { mergeProgress, progressFile, readProgressFile } from '../src/scripts/progress';

const sample = { completed: ['stocks/what-is-a-stock', 'options/delta'], quizzes: { 'options/delta': { score: 2, total: 3 } } };

describe('progress files', () => {
  it('round-trips', () => {
    expect(readProgressFile(progressFile(sample, new Date(0)))).toEqual(sample);
  });
  it('rejects files that are not progress files', () => {
    for (const text of ['', 'hello', '[]', '{}', 'null', '{"format":"other","completed":[]}', '{"format":"openfloor-progress"}']) expect(readProgressFile(text)).toBeNull();
  });
  it('drops malformed entries', () => {
    const text = JSON.stringify({
      format: 'openfloor-progress',
      version: 1,
      completed: ['options/delta', 'options/delta', 7, '<script>', '../x'],
      quizzes: { 'options/delta': { score: 9, total: 3 }, 'options/gamma': { score: 3, total: 3 }, bad: { score: 1, total: 1 }, 'options/vega': null },
    });
    expect(readProgressFile(text)).toEqual({ completed: ['options/delta'], quizzes: { 'options/gamma': { score: 3, total: 3 } } });
  });
  it('merges by combining lessons and keeping the best scores', () => {
    const merged = mergeProgress(sample, { completed: ['options/delta', 'futures/tick-size'], quizzes: { 'options/delta': { score: 1, total: 3 }, 'futures/tick-size': { score: 3, total: 3 } } });
    expect(merged.completed.sort()).toEqual(['futures/tick-size', 'options/delta', 'stocks/what-is-a-stock']);
    expect(merged.quizzes).toEqual({ 'options/delta': { score: 2, total: 3 }, 'futures/tick-size': { score: 3, total: 3 } });
  });
});
