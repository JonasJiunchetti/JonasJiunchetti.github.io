# F005: Launch

## Status
in-progress

FR-1 to FR-3 are met. The history check of 2026-12-23 found no secret, client name or phone number outside the CV files; repeat it right before publishing. FR-4 waits for the owner's go-ahead.

## Source
- Milestone M1 in [product.md](../product.md)

## Objective
The page is public, fast and looks right when its link is shared.

## Scope
- Included: share title, description and image; weight check; history check; publishing.
- Excluded: own domain, visitor analytics.

## Requirements
- FR-1: A shared link shows a title, a description and an image, in English.
- FR-2: An automated check fails when the first load exceeds the JavaScript limit in the [architecture](../../docs/architecture.md).
- FR-3: Before publishing, the full history is checked for secrets, phone numbers and client names.
- FR-4: The page is published at `https://jonasjiunchetti.github.io`.

## Business Rules and Constraints
- Making the repository public needs the owner's explicit go-ahead (foundations §7.3).
- The first-impression test in the PRD is done by Jonas with real people.

## Acceptance Criteria
- Given the built page, then its share tags are complete and the image address opens.
- Given the history check, then it finds nothing private.
- Given the published address, when it is opened and refreshed, then the page loads without errors.

## Dependencies
- F002, F003, F004. GitHub Pages.

## Testing and Verification
- End-to-end: share tags, share image, JavaScript weight.
- By hand: a real share preview after publishing.
