/** Marks the self-check quiz at the end of a lesson and keeps the best score in this browser. */
import { getQuizScores, saveQuizScore } from './progress';

export function startQuizzes() {
  document.querySelectorAll<HTMLElement>('[data-quiz]').forEach(start);
}

function start(root: HTMLElement) {
  const id = root.dataset.quiz!;
  const form = root.querySelector('form')!;
  const check = root.querySelector<HTMLButtonElement>('[data-quiz-check]')!;
  const retry = root.querySelector<HTMLButtonElement>('[data-quiz-retry]')!;
  const score = root.querySelector<HTMLElement>('[data-quiz-score]')!;
  const best = root.querySelector<HTMLElement>('[data-quiz-best]')!;
  const questions = [...form.querySelectorAll<HTMLFieldSetElement>('fieldset')];

  const showBest = () => {
    const s = getQuizScores()[id];
    best.textContent = s ? `Your best score: ${s.score} of ${s.total}.` : '';
  };

  const picked = (q: HTMLFieldSetElement) => q.querySelector<HTMLInputElement>('input:checked');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = questions.filter((q) => !picked(q));
    if (missing.length) {
      score.textContent = missing.length === 1 ? 'One question still needs an answer.' : `${missing.length} questions still need an answer.`;
      missing[0]!.querySelector('input')!.focus();
      return;
    }
    let right = 0;
    for (const q of questions) {
      const answer = q.dataset.answer!;
      const choice = picked(q)!;
      const correct = choice.value === answer;
      if (correct) right++;
      q.querySelectorAll<HTMLInputElement>('input').forEach((input) => {
        const label = input.closest('label')!;
        if (input.value === answer) label.dataset.mark = 'right';
        else if (input === choice) label.dataset.mark = 'wrong';
        input.disabled = true;
      });
      const why = q.querySelector<HTMLElement>('[data-why]')!;
      const chosen = q.querySelector(`input[value="${answer}"]`)!.parentElement!.textContent!.trim();
      why.querySelector('[data-verdict]')!.textContent = correct ? 'Correct.' : `Not quite. The answer is “${chosen}”.`;
      why.hidden = false;
    }
    score.textContent = `You got ${right} of ${questions.length}.`;
    saveQuizScore(id, right, questions.length);
    showBest();
    check.hidden = true;
    retry.hidden = false;
    retry.focus();
  });

  retry.addEventListener('click', () => {
    form.reset();
    for (const q of questions) {
      q.querySelectorAll('input').forEach((input) => {
        input.disabled = false;
        delete input.closest('label')!.dataset.mark;
      });
      q.querySelector<HTMLElement>('[data-why]')!.hidden = true;
    }
    score.textContent = '';
    check.hidden = false;
    retry.hidden = true;
    questions[0]?.querySelector('input')?.focus();
  });

  check.hidden = false;
  showBest();
}
