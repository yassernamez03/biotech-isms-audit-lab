export const audit = {
  rtoSeconds: 11,
  rtoTargetSeconds: 120,
  manifestMatches: 26,
  manifestEntries: 26,
  testedAtUtc: '02/12/2026',
  verificationSheetTime: '17:43 GMT',
  firstTestTime: '21:15:49 UTC',
  incident: [
    { time: '21:15:49', label: 'Accès indu détecté' },
    { time: '21:17:08', label: 'Retest réussi' },
    { time: '21:29', label: 'Clôture fictive' },
  ],
  risks: [
    { id: 'R1', name: 'Fuite R&D directe', g: 3, v: 3, origin: 'cas' },
    { id: 'R2', name: 'Fuite via P3', g: 3, v: 2, origin: 'cas' },
    { id: 'R3', name: 'Fuite via F3', g: 3, v: 4, origin: 'cas' },
    { id: 'R4', name: 'Arrêt via F2', g: 4, v: 2, origin: 'cas' },
    { id: 'R5', name: 'Étiquette altérée', g: 4, v: 1, origin: 'cas' },
    { id: 'R6', name: 'Données cliniques', g: 3, v: 3, origin: 'hypothèse' },
    { id: 'R7', name: 'Trace qualité faussée', g: 4, v: 2, origin: 'hypothèse' },
    { id: 'R8', name: 'Résultat R&D altéré', g: 3, v: 2, origin: 'hypothèse' },
  ],
} as const
