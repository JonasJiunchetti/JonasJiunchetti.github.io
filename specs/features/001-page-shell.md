# F001: Page shell, look and languages

## Status
ready

## Source
- Milestone M1 in [product.md](../product.md)

## Objective
Give every section one look, one navigation and two languages.

## Scope
- Included: theme and fonts, header with section links, language switch, skip link, footer, motion setup.
- Excluded: the content of the sections (F002 to F004).

## Requirements
- FR-1: The first visit opens in Portuguese when the browser's preferred language is Portuguese, otherwise in English.
- FR-2: A visible switch changes every text without reloading or losing the scroll position, and the choice is remembered.
- FR-3: Changing the language updates the page's declared language and its title.
- FR-4: The header stays reachable while scrolling. On a phone, its links open from a menu button.
- FR-5: A skip link takes keyboard users to the main content.

## Acceptance Criteria
- Given a browser in pt-BR, when the page opens, then it is in Portuguese. Given fr-FR, then English.
- Given a chosen language, when the page is reloaded, then that language stays.
- Given blocked storage, when the page opens and the language is switched, then it works without an error.
- Given a phone, when the menu opens, then Escape or choosing a link closes it, and focus is not lost.
- Given a section link, when it is used, then the section heading is visible and not covered by the header.

## Dependencies
- Foundations Part B: Languages, Typeface, Animation.

## Technical Approach
- See [architecture](../../docs/architecture.md). New packages: `motion`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`.
- Icons are a few inline SVGs, so no icon library.

## Testing and Verification
- Unit: language choice (browser, stored, invalid value, blocked storage).
- End-to-end: switch, reload, menu, skip link, axe in both languages.
- `bin/dev lint`, `typecheck`, `test`, `e2e`.
