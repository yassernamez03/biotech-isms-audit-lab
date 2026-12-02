# Internal Authorization / Rules of Engagement

## 1. General information
- Project: Audit & test of the ISMS of a fictional vaccine-manufacturing company
- Date: [02/12/2026]
- Team members: [Name 1], [Name 2], [Name 3], [Name 4]
- Mock-up owner (acting as client): [Name]
- Person running the tests: [Name]
- Person verifying the results: [Name] (must be a different person)

## 2. Authorization
The owner authorizes the team to run the tests T1 to T7 described below,
only on the mock-up defined in section 3, during the time slot in section 5.
All members have read and approve this document.

## 3. Scope (what may be tested)
- Docker services: `rd`, `prod`, `partner`
- Docker internal networks: `rdnet`, `prodnet`
- Host machine: only to run Docker commands and store evidence

## 4. Objectives
- T1: R&D access control (before/after fix)
- T2: Sharing limited to the laboratory
- T3: Production network segmentation
- T4: Integrity of batch labels
- T5: Logging of accesses and changes
- T6: Backup and restore (continuity)
- T7: Incident response exercise (no real notification)

## 5. Time slot
- From [03/12/2026] to [06/12/2026]

## 6. Limits (what is forbidden)
- Fictional data only: no real personal, medical or company data
- Docker internal networks only: no published ports, no external targets
- No attack, scan or test on any real system, person or website
- No denial of service, no destructive action outside the lab volumes
- No real notification, email or report sent to any authority
- Evidence must not be modified after the SHA-256 manifest is generated

## 7. Validation
| Member | Role | Approved (date) |
|---|---|---|
| [Name 1] | [Tester] | [02/12/2026] |
| [Name 2] | [Verifier] | [02/12/2026] |
| [Name 3] | [Member] | [02/12/2026] |
| [Name 4] | [Member] | [02/12/2026] |