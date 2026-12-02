# Results table (T1-T7), observed values

| ID | Expected | Observed | Status | Evidence | Verified by Machnaoui |
|---|---|---|---|---|---|
| T1 | Unauthorized 200 before the fix; 401/200/403/403 after | Before: lab = 200 and IT = 200, both returned FICTIONAL-CONFIDENTIAL. After RD_STRICT=1: anonymous = 401, rd = 200, lab = 403, IT = 403 | Non-conformity NC-01 found, then corrected and closed | 02_rd_avant, 03_rd_apres | pending |
| T2 | Lab 200 without `result`; IT contractor 403 | Lab = 200 with only `study` and `status` (no `result`); IT = 403 | Compliant | 04_partage | pending |
| T3 | Different networks; partner reaches rd but not prod | partner on rdnet, prod on prodnet; prod health = 200; rd health = 200; partner to 172.18.0.2 = "Network is unreachable" (Errno 101) | Compliant | 05_cloisonnement | pending |
| T4 | 200, 403, 200 unchanged, 200 HOLD, 200 HOLD | Exactly: 200 VALIDATED, 403, 200 VALIDATED, 200 HOLD, 200 HOLD | Compliant | 06_integrite | pending |
| T5 | Timestamped 403/200 entries; no tokens in logs | 403 entries for roles lab and IT on /rd, IT on /share, production on POST /labels; 200 entries for quality POSTs; "OK: no demo token in audit logs" | Compliant | 07_journalisation, 07_*_audit.jsonl | pending |
| T6 | Identical hash; service 200; RTO <= 120 s | SHA-256 before and after both e0c734ed...ec52 (identical); service 200; RTO = 11 s; restored lot = VALIDATED | Compliant | 08_restauration, lot_backup/lot_restored.json | pending |
| T7 | Complete incident sheet and fictional decision | INC-01 sheet written from the real log timestamps (detection 21:15:49 UTC, retest 21:17:08 UTC) | Compliant once 09_incident.png is added | 09_incident.md/.png | pending |

## Notes and deviations
- T1: the first health check right after recreating `rd` returned "connection refused" (service still starting). The four test calls ran once it was up.
- T5: the T5 export was taken before T6, so the restore appears only in the final exports (rd_audit_final / prod_audit_final).
- T6: the lot was VALIDATED at backup time (reset after T4), not HOLD as the guide predicted. The identical hash proves the restore.
- T6: RPO = 0 is trivial here because the backup is taken immediately before the simulated loss.
- T2 and T4: these controls are implemented in the mock-up app itself, so they demonstrate a control, not a real-world risk elimination.
- T3: validates one network path only, not an industrial network or the maintenance equipment of R4.
