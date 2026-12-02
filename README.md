# Biotech ISMS Audit Lab

Practical activity: Audit, Digital Law & Ethical Hacking (UH2C / ENSET, 2026/2027)

## Objective
Test and validate security controls on a mock-up of a fictional vaccine-manufacturing
company, based on the ANSSI EBIOS Risk Manager case study.

## Environment
Docker + Docker Compose, Python, isolated R&D and production networks,
fictional data and demo roles only.

## Quick start
Initial configuration (shows non-conformity NC-01):

    RD_STRICT=0 docker compose up -d

Corrected configuration:

    RD_STRICT=1 docker compose up -d --force-recreate rd

Status and shutdown (never add -v before evidence is saved):

    docker compose ps
    docker compose down

## Tests
- T1: R&D access control (before/after fix)
- T2: Sharing limited to the laboratory
- T3: Production network segmentation
- T4: Batch label integrity
- T5: Logging and traceability
- T6: Backup and restore
- T7: Incident response exercise

## Results
- 7/7 tests and exercises completed
- 1 non-conformity (NC-01) identified, corrected and retested
- Measured RTO: 11 seconds

## Evidence (preuves/)
- 10_resultats.md: results table
- 11_verification.md: independent verification
- SHA256SUMS.txt: integrity manifest (version 2, see archive/)

## Limits
Educational use only. All data and identities are fictional. No external systems
or real personal data. The initial insecure configuration must never be used in
production. This lab demonstrates selected controls; it is not an ISO 27001 certification.
