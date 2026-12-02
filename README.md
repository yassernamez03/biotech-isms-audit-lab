# Biotech ISMS Audit Lab

Test and validation lab for the "Audit, Digital Law & Ethical Hacking" practical activity (UH2C/ENSET 2026/2027).
Based on the ANSSI EBIOS Risk Manager example of a fictional vaccine manufacturer.

> **Educational use only.** All data, names and tokens are fictional.
> The lab runs on isolated Docker networks with no published ports.
> The access-control flaw (`RD_STRICT=0`) is deliberately seeded to demonstrate an audit / fix / retest cycle.
> Never reuse this configuration in production.

## Quick start
```bash
RD_STRICT=0 docker compose up -d
```
See the test guide (T1–T7) and the `preuves/` folder for the evidence.