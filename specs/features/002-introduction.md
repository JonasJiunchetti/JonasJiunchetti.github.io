# F002: Introduction

## Status
ready

## Source
- Milestone M1 in [product.md](../product.md)

## Objective
A visitor knows who Jonas is and what he does without scrolling, and remembers the page.

## Scope
- Included: name, role, short text, photo, main actions, moving light effect, rotating list of what he builds.
- Excluded: detailed experience (F004).

## Requirements
- FR-1: Name, role, and links to the work and the contact are visible without scrolling on a common phone and laptop.
- FR-2: A soft ring of light grows behind the introduction and reacts slightly to the pointer.
- FR-3: One phrase rotates through the kinds of product Jonas builds. A control pauses it.
- FR-4: The photo is shown at a modest size, with its background blended into the page. The face is not changed.

## Business Rules and Constraints
- The rules of the "Light effect" capability in [foundations](../../docs/foundations.md) Part B apply.
- Screen readers get the full list once, not every change.

## Acceptance Criteria
- Given a 390x844 phone or a 1366x768 laptop, when the page opens, then the name, role and main action are inside the first screen.
- Given "reduce motion", when the page opens, then nothing moves, the phrase does not rotate and a still light is shown.
- Given no WebGL2, or a lost graphics context, then the still light is shown and there is no error.
- Given the introduction is off screen or the tab is hidden, then drawing stops.

## Dependencies
- F001. Foundations Part B: Light effect, Animation.

## Technical Approach
- The shader code loads after the first paint, in its own file.
- The photo is a compressed copy at the sizes used on the page.

## Testing and Verification
- Unit: rotation, pause, reduced motion, no-WebGL2 fallback.
- End-to-end: first-screen check at both sizes, reduced motion, axe.
