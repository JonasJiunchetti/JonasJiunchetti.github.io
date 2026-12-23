# F003: Private work and projects

## Status
ready

## Source
- Milestone M1 in [product.md](../product.md)

## Objective
A visitor sees what Jonas has delivered for companies and can judge two public projects quickly.

## Scope
- Included: six private deliveries, two project showcases (BI Builder and DocRAG).
- Excluded: guided demos (M2), detailed case studies (M3).

## Requirements
- FR-1: The private work lists six deliveries: payment gateway, appointment workflow, back office, reports, notifications, signed documents. Choosing one shows what was built, the result and an abstract drawing.
- FR-2: The section says that the code is private and the work was done in a team.
- FR-3: Each project shows the problem, what was built, the main technologies, a picture and a link to the code.
- FR-4: Pictures that are drawings are labelled as illustrations.
- FR-5: A live link shows only when the project's data has one. In M1 neither has: BI Builder needs an account, and DocRAG has no live app.

## Business Rules and Constraints
- Private work names only the sector (telemedicine), the payment providers, the delivery and the result. No client name, screenshot, link or other identifying detail.
- Results say what the product does now. No measured effect is claimed, because none was recorded.

## Acceptance Criteria
- Given the list of deliveries, when one is chosen by mouse, touch or keyboard, then its text and drawing appear, and the choice is announced to screen readers.
- Given a phone, then every delivery is readable without horizontal scrolling.
- Given a project, when its code link is used, then the public repository opens.
- Given a project without a live link, then no live link or placeholder is shown.

## Dependencies
- F001. Foundations Part B: Animation.

## Technical Approach
- Desktop: a list of tabs beside one panel, following the ARIA tabs pattern. Phone: the same tabs, stacked.
- Drawings are built in code, so they are sharp, small and translated. The BI Builder drawing uses a question, SQL and result recorded from the app with its sample data.

## Testing and Verification
- Unit: tab selection and arrow keys, live link shown only with data.
- End-to-end: choose a delivery, link addresses, no overflow, axe.
