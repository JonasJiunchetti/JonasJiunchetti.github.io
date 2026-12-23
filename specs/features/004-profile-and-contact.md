# F004: Services, experience, CV and contact

## Status
ready

## Source
- Milestone M1 in [product.md](../product.md)

## Objective
A recruiter checks Jonas's history and downloads the CV; a client sees what he can build; both can contact him.

## Scope
- Included: services, work history, education and courses, languages, skills, CV download, email and LinkedIn.
- Excluded: contact form, WhatsApp, prices.

## Requirements
- FR-1: Services name what Jonas can build and invite the visitor to start a conversation.
- FR-2: Work history and education match the CVs.
- FR-3: Skills are grouped by area.
- FR-4: The CV link downloads the PDF in the page's language.
- FR-5: Email and LinkedIn are links. The email can also be copied, with a visible confirmation.

## Business Rules and Constraints
- The phone number is only inside the CV files.

## Acceptance Criteria
- Given the page in Portuguese, when the CV is downloaded, then it is the Portuguese PDF. The same applies to English.
- Given the copy button, when copying is refused by the browser, then the email stays visible and selectable, and no false confirmation shows.
- Given the page's text and code, when searched, then no phone number is found.

## Dependencies
- F001.

## Technical Approach
- The CV files are in `public/cv/`, with stable names.

## Testing and Verification
- Unit: copy success and failure, CV address by language.
- End-to-end: both CV files are served as PDF, contact links, axe.
