# Accessibility

Target: WCAG 2.2, level AA. The public statement is at `/accessibility/`; keep it true when something changes.

## Automatic checks

`npm run check:a11y` tests every page of the built site with axe-core, in the light theme on a computer screen and
the dark theme on a phone screen. It also fails if a page scrolls sideways at 320 pixels wide or with wide text
spacing. It needs Playwright, which is not a project dependency:
`npm install --no-save playwright && npx playwright install chromium`. GitHub runs it on every push to `develop` and `main` and on every pull request.
`tests/contrast.test.ts` checks every colour pair in both themes.

## Checks by hand

Tools find only part of the problems. Go through these for a new kind of page, tool or component:

1. **Keyboard.** Tab through the page. Every link, button and field is reachable, in a sensible order, with a visible
   outline, and never hidden behind the header or an open menu. Escape closes menus and dialogs, and focus goes back.
2. **No single-key shortcuts.** Use Ctrl or Cmd with a letter. Single keys fire by accident for people who control the
   computer by voice.
3. **Fields.** Every hint and error message is tied to its field: `.hint` inside `.field` is linked by `linkHints`, and
   errors go through `markInvalid` and `showError` (`src/scripts/fields.ts`).
4. **Changing results.** Put `data-announce` on the list or sentence that changes. Its first four results are read out
   with their labels when the typing pauses.
5. **State.** Anything shown by a color, an icon or a tick is also there as text (for example "(completed)").
6. **Tables.** Lesson tables scroll in their own frame (`ScrollTable.astro`). Do not change a table's `display`.
7. **Charts.** `title` and `desc` say what the chart shows, with its numbers. Lines differ by dash pattern as well as
   color. Look at the picture in both themes: no label may sit on top of candles.
8. **Enlarged text.** 200% text size and 400% zoom keep everything readable.

## Audit of December 29, 2026

All 353 pages in both set-ups, 22 kinds of page walked by keyboard on a computer and a phone screen, 9,736 chart labels measured for contrast in both themes.
axe-core reported nothing; the checks by hand found the problems below, all fixed in the same release.

| Problem | WCAG | Fix |
| --- | --- | --- |
| Pressing "/" opened search | 2.1.4 | Only Ctrl or Cmd + K opens it |
| On phones, focus moved behind the open menu | 2.4.11 | Tabbing out of the menu closes it |
| Hints and errors in the tools were not tied to their fields | 1.3.1, 3.3.1 | `src/scripts/fields.ts` |
| New results were read out as bare numbers, or not at all | 4.1.3 | Read out with labels once typing pauses |
| Completed lessons were marked by a tick only | 1.3.1 | "(completed)" for screen readers |
| Two strategy lessons scrolled sideways at 400% zoom | 1.4.10 | Tables scroll in their own frame |
| The Futures page could scroll sideways on devices with slightly wider letters | 1.4.10 | The table heading wraps; `check:a11y` now asks for room to spare |
| Wide tables widened the page with 200% text | 1.4.4 | The same frame |
| The logo ran under the search button with wide text spacing | 1.4.12 | The name wraps |
| One chart label sat on top of candles | 1.4.3 | Label moved |

Not done yet: a session with people who use a screen reader every day, and a check on real iPhones, Android phones and
Windows high-contrast themes.
