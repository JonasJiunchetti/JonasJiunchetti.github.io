# Architecture

Shared technical decisions that `foundations.md` does not cover. Proposed with the M1 plan on 2026-12-23.

## Page structure

One page, in this order: header, introduction, private work, projects, services, experience and skills, contact, footer. Each section is a folder in `src/features/` and has a stable `id` that the header links to.

| Part | Responsibility |
|---|---|
| `src/app/` | Page order, language provider, motion setup, theme |
| `src/features/<section>/` | One section: its components, its styles and its tests |
| `src/content/` | All visible text and data, typed, in English and Portuguese |
| `src/shared/` | Pieces used by two or more sections: language hook, buttons, section heading, reveal animation |

## Texts and languages

- Every visible text, image description and accessible label comes from `src/content/`. Components hold no text.
- The English texts define the type; the Portuguese texts must match it, so a missing translation fails the type check.
- Sections read texts through one hook in `shared/`. The provider in `app/` owns the current language.

## Motion

- `LazyMotion` (strict) and the reduced-motion setting are set once, in `app/`.
- The HTML is complete before any animation. An animation may change position or glow, but text never depends on it to become readable.
- Anything that moves by itself for more than 5 seconds has a pause control or stops alone (WCAG 2.2.2).

## Look

- Dark only. Near-black background, light headings, grey body text, one ice-mint accent. Colors are tokens in `src/app/theme.css`.
- Geist for text; Geist Mono for small labels.
- The style reference (Akai) is for mood only. None of its logos, texts, images or code is used.

## Quality

- Text contrast meets WCAG AA, checked by axe in both languages, at mobile and desktop size.
- First load: at most 150 kB of JavaScript, compressed, checked by an automated test.
- Without WebGL2, storage or animation, the page still shows everything.

## Privacy

- The page calls no external service and sets no cookie. It stores only the chosen language, in `localStorage`.
- The phone number exists only inside the CV files. No client name exists anywhere in the repo.
