# Independent verification sheet

Verifier: Machnaoui Abdellatif
Date / time: 06/12/26 17:43 GMT

## Checks (tick only what you personally re-checked)
- [x] T1: 02_rd_avant.txt shows 200/200; 03_rd_apres.txt shows 401/200/403/403
- [x] T2: 04_partage.txt shows 200 without `result` for lab, 403 for IT
- [x] T3: 05_cloisonnement.txt shows different networks and "Network is unreachable"
- [x] T4: 06_integrite.txt shows 200, 403, 200, 200, 200 (VALIDATED, VALIDATED, VALIDATED, HOLD, HOLD)
- [x] T5: no `demo-` token in the audit logs
- [x] T6: the two SHA-256 hashes are identical; RTO <= 120 s
- [x] T7: 09_incident.md has no placeholder left
- [x] 10_resultats.md matches the evidence files

## Remarks / differences found
No differences found. Observed values match the evidence files. NC-01 was corrected and successfully retested.

## Conclusion
[x] I confirm the observed values in 10_resultats.md match the evidence.
[ ] I found differences (listed above).

Signature (name): Machnaoui Abdellatif
