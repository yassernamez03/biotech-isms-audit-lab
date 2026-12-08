---
theme: default
title: Audit et validation d'un SGSI
lang: fr
aspectRatio: 16/9
canvasWidth: 1280
transition: fade
colorSchema: light
fonts:
  sans: Arial
---

<div class="cover-band"></div>
<div class="eyebrow">ENSET Mohammedia · II CCN · 2026/2027</div>
<img class="cover-logo" src="/logos/enset.png" alt="Logo ENSET Mohammedia" />
<h1 class="cover-title">Audit et validation d'un SGSI</h1>
<div class="cover-subtitle">Cas d'une société fictive de biotechnologie fabriquant des vaccins</div>
<div class="accent-line"></div>
<div class="cover-meta">Module : Audit, Droit Numérique et Hacking Éthique<br>Yasser Namez · Tarik Khoumri · Machnaoui Abdellatif<br>Encadrant : Pr. Kamal EL GUEMMAT</div>
<SlideFooter :n="1" source="Rapport ENSET · cas pédagogique" />

<!--
Bonjour à tous.

Aujourd'hui, nous allons vous présenter notre travail sur l'audit et la validation d'un système de gestion de la sécurité de l'information, dans le contexte d'une entreprise spécialisée dans la fabrication de vaccins.

Notre objectif est de partir des risques auxquels cette entreprise pourrait faire face, puis de vérifier concrètement certaines mesures de sécurité à travers une maquette technique isolée.

Les résultats que nous allons présenter sont basés sur les tests et les preuves recueillis pendant notre travail.

Transition : Mais avant de parler de sécurité, il faut d'abord comprendre les activités que nous cherchons à protéger.
-->

---

# Que devons-nous protéger ?

<div class="cols-4" style="margin-top:72px">
  <div class="value-block" v-click>
    <div class="label">Recherche et développement</div>
    <div class="need">Confidentialité</div>
    <div class="detail">Éviter le vol des recherches</div>
  </div>
  <div class="value-block" v-click>
    <div class="label">Production des vaccins</div>
    <div class="need">Disponibilité</div>
    <div class="detail">Éviter l'arrêt de fabrication</div>
  </div>
  <div class="value-block" v-click>
    <div class="label">Traçabilité et contrôle qualité</div>
    <div class="need">Intégrité</div>
    <div class="detail">Éviter l'altération des lots</div>
  </div>
  <div class="value-block" v-click>
    <div class="label">Données des essais cliniques</div>
    <div class="need">Confidentialité</div>
    <div class="detail">Hypothèse du scénario</div>
  </div>
</div>
<div class="workflow-line"><span>Concevoir le SGSI</span><span class="arrow">→</span><span>Tester les contrôles</span><span class="arrow">→</span><span>Valider et améliorer</span></div>
<SlideFooter :n="2" source="Cas métier · AP et rapport ENSET" />

<!--
Notre entreprise repose principalement sur trois activités : la recherche et développement, la fabrication des vaccins et le contrôle qualité.

Nous avons également ajouté un quatrième élément : les données des participants aux essais cliniques. Il s'agit d'une hypothèse pédagogique, car aucune donnée réelle n'a été utilisée.

Chacune de ces activités présente des besoins de sécurité différents.

La confidentialité permet de protéger les résultats de recherche et les données sensibles. La disponibilité garantit que les activités de fabrication peuvent continuer. Enfin, l'intégrité et la traçabilité permettent de s'assurer que les résultats et les informations concernant les lots restent fiables.

Ces besoins constituent le point de départ de notre analyse des risques.

Maintenant que nous connaissons les activités à protéger, voyons comment nous avons identifié les risques.
-->

---

# Notre démarche EBIOS RM

<EbiosFlow :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="ref-row"><div class="ref">ISO 27001</div><div class="explain">Exigences du SGSI</div></div>
<div class="ref-row"><div class="ref">ISO 27005 / EBIOS</div><div class="explain">Analyse et traitement des risques</div></div>
<div class="ref-row"><div class="ref">ISO 27007 / 27008</div><div class="explain">Audit et évaluation des mesures</div></div>
<SlideFooter :n="3" source="ANSSI, guide EBIOS Risk Manager · supports ENSET" />

<!--
Pour identifier et analyser les risques, nous avons utilisé la méthode EBIOS Risk Manager, proposée par l'ANSSI.

Cette méthode se déroule en cinq ateliers.

Le premier permet de définir le contexte, les activités importantes et les besoins de sécurité. Le deuxième identifie les sources de risque, comme un concurrent ou un hacktiviste.

Les troisième et quatrième ateliers permettent d'étudier les chemins possibles et les différents scénarios de risque. 

Enfin, le cinquième atelier consiste à définir les mesures de sécurité et à préparer les décisions concernant les risques.

En parallèle, nous nous sommes appuyés sur plusieurs normes ISO. L'ISO 27001 définit les exigences d'un SGSI. L'ISO 27005 concerne la gestion des risques. Les normes ISO 27007 et 27008 servent de référence pour la conduite et l'évaluation des audits.

Nous avons également utilisé les normes 27002, 27004 et 27035 pour les mesures de sécurité, leur suivi et la gestion des incidents. Enfin, l'ISO 27006 concerne les organismes de certification. Notre travail est un exercice d'audit pédagogique, et non une certification.

Après cette analyse, nous avons retenu plusieurs risques que nous allons maintenant présenter.
-->

---

# Huit risques, dont trois scénarios ajoutés

<RiskMatrix :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="caption" style="margin-top:7px">R1–R5 : cas EBIOS · R6–R8 : hypothèses · R3 refusé dans l'arbitrage simulé</div>
<SlideFooter :n="4" source="Rapport §3.4–3.5 et annexe C · cotations initiales" />

<!--
Tarik · 0:55. [Clic 1 : R1 à R5 du cas ; clic 2 : R6 à R8 proposés ; clic 3 : R3.] Les axes vont de 1 à 4. R1 à R5 suivent l'exemple EBIOS ; R6 concerne les données cliniques, R7 les traces qualité et R8 l'altération d'un résultat R&D. Ces trois extensions sont des hypothèses. Les couleurs suivent notre seuil local G × V et ne représentent pas une fréquence mesurée. Le risque R3 via F3 reste inacceptable ; la direction de jeu le refuse. Transition : quel périmètre avons-nous réellement audité ?
-->

---

# Un audit autorisé et encadré

<AuditFlow :step="$clicks" />
<span v-click class="click-anchor"></span>
<div class="cols-2" style="margin-top:10px">
  <div v-click>
    <div class="statement" style="margin-bottom:15px">Périmètre autorisé</div>
    <p>Trois conteneurs · données fictives<br>Autorisation écrite · aucun système externe</p>
    <div class="caption">Rôles du scénario : direction, DSI et RSSI.</div>
  </div>
  <div v-click>
    <div class="statement" style="margin-bottom:15px">Cadre juridique à examiner</div>
    <div class="legal-grid">
      <span>09-08 / CNDP</span><span>Données personnelles</span>
      <span>28-13</span><span>Essais sur personnes, si concernés</span>
      <span>05-20 / DGSSI</span><span>Si le périmètre s'applique</span>
      <span>RGPD</span><span>Si applicable</span>
    </div>
  </div>
</div>
<div class="notice" style="margin-top:20px">CNDP : formalités du traitement et incident à distinguer · aucun délai de 72 h présumé</div>
<SlideFooter :n="5" source="preuves/00_autorisation.md · analyse juridique du rapport" />

<!--
Machnaoui · 0:55. [Clics : démarche, périmètre, droit.] L'autorisation limite les tests à trois conteneurs et à des données fictives. Tarik joue la direction, Yasser la DSI et l'exécution, et je suis désigné RSSI et vérificateur dans la fiche ; mon indépendance documentaire reste à clarifier. Pour le cas clinique fictif, les lois 09-08 et 28-13 doivent être analysées. La loi 05-20 et le RGPD dépendent de leur champ ; la loi 07-03 encadre les accès frauduleux. Déclarer un traitement à la CNDP ne signifie pas automatiquement notifier une violation sous 72 heures. Aucun tiers n'a été testé ni notifié. Transition : voici la maquette.
-->

---

# Architecture de notre maquette

<LabArchitecture :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="architecture-facts">Python 3.12 · Docker Compose · contrôle d'accès par rôle · volumes persistants</div>
<SlideFooter :n="6" source="compose.yaml · app.py · preuves/01_environnement.png" />

<!--
Yasser · 0:50. [Clics : réseau R&D, réseau production, accès bloqué.] Docker Compose crée trois services Python : partner, rd et prod. Partner et rd partagent rdnet ; prod est sur prodnet. Les deux réseaux sont déclarés internes, sans port publié sur l'hôte. Chaque service métier a un volume Docker persistant pour ses fichiers et journaux ; ce n'est pas une sauvegarde externe. Les identités de démonstration servent aux essais de droits. L'accès partner vers prod échoue au niveau réseau. Cette séparation teste une idée de cloisonnement, sans représenter les automates industriels d'une vraie usine. Transition : le premier test a révélé un écart concret.
-->

---

# T1 : détection et correction de NC-01

<AccessComparison :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="t1-proofs">
  <figure><div class="shot-window"><img src="/evidence/02_rd_avant.png" alt="Capture du test initial, réponses HTTP 200 pour laboratoire et IT" /></div><figcaption>Avant · preuve originale 02_rd_avant.png</figcaption></figure>
  <figure><div class="shot-window after"><img src="/evidence/03_rd_apres.png" alt="Capture du retest, réponses HTTP 401, 200, 403 et 403" /></div><figcaption>Après · preuve originale 03_rd_apres.png</figcaption></figure>
</div>
<SlideFooter :n="7" source="preuves/02_rd_avant.txt · 03_rd_apres.txt" />

<!--
Yasser · 1:20. [Clic 1 : avant.] Le critère est le moindre privilège : seul le rôle R&D doit lire le résultat complet. Or, avec RD_STRICT à zéro, les identités laboratoire et IT recevaient HTTP 200 avec le champ result, bien que les données soient fictives. C'est NC-01. L'anonyme et R&D n'étaient pas montrés dans la preuve initiale ; nous ne leur attribuons pas de résultat avant correction. [Clic 2 : après.] La configuration RD_STRICT=1 a été appliquée puis retestée : anonyme 401, R&D 200, laboratoire 403, IT 403. 401 signifie non authentifié ; 403 signifie accès refusé. [Clic 3 : conclusion.] Le retest documente la correction sur cette maquette. Le refus transitoire du health check pendant le redémarrage n'est pas le résultat final. Transition : les autres contrôles.
-->

---

# T2 à T5 : les autres contrôles

<ControlSummary :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="caption" style="margin-top:20px">T2 : champ <code>result</code> absent · T3 : réseau inaccessible · T4 : <code>VALIDATED → HOLD</code> par qualité · T5 : logs applicatifs</div>
<SlideFooter :n="8" source="preuves/04_partage.txt · 05_cloisonnement.txt · 06_integrite.txt · 07_journalisation.txt" />

<!--
Yasser · 1:05. [Clic 1 : T2 et T3.] Le laboratoire reçoit HTTP 200 pour une vue limitée à l'étude et au statut, sans le champ result ; le prestataire IT reçoit 403. Pour T3, les services rd et prod répondent chacun 200 au contrôle de santé, mais partner ne peut pas joindre prod : le système renvoie un réseau inaccessible. [Clic 2 : T4 et T5.] En production, l'écriture sur le lot est refusée avec 403. Le rôle qualité peut le placer de VALIDATED à HOLD avec 200 ; la lecture finale confirme HOLD. Les journaux JSONL examinés portent l'heure, le rôle, l'action et le statut, sans jeton de démonstration trouvé. Ce sont des journaux applicatifs, pas un dispositif inviolable. Transition : avons-nous pu restaurer le lot ?
-->

---

# T6 : restauration et continuité

<div class="restore-flow" v-click>Sauvegarde <span>→</span> Perte simulée <span>→</span> Restauration <span>→</span> Vérification</div>
<RtoChart :step="$clicks" />
<span v-click class="click-anchor"></span>
<div class="restore-result" v-click>SHA-256 identiques · HTTP 200 · lot restauré <strong>VALIDATED</strong></div>
<div class="shot-window restoration"><img src="/evidence/08_restauration.png" alt="Capture originale du test de restauration : RTO 11 secondes, hashes égaux et HTTP 200" /></div>
<div class="caption" style="margin-top:5px">Extrait de la capture originale 08_restauration.png · valeurs transcrites ci-dessus</div>
<SlideFooter :n="9" source="preuves/08_restauration.txt · lot_backup.json · lot_restored.json" />

<!--
Yasser · 0:55. [Clic 1 : étapes.] Nous avons sauvegardé le fichier du lot, simulé sa perte, restauré ce même fichier puis vérifié le service. [Clic 2 : graphique.] Sur une échelle commune de zéro à 120 secondes, le temps de reprise mesuré est de 11 secondes, sous la cible pédagogique de 120 secondes. [Clic 3 : contrôle.] Les deux fichiers ont le même SHA-256, le service répond 200 et le lot restauré porte l'état VALIDATED. Le RPO est nul uniquement pour ce scénario où la sauvegarde précède immédiatement la perte. Une restauration réussie ne démontre ni haute disponibilité permanente ni SLA industriel. Transition à Machnaoui : voici la gestion de l'incident associé à NC-01.
-->

---

# T7 : exercice de gestion d'incident

<div class="caption" style="font-size:21px;margin-top:-9px">INC-01 · 02/12/2026 · heures UTC</div>
<IncidentTimeline :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="incident-note">Un circuit de décision testé sur un scénario fictif, lié à l'accès indu de T1.</div>
<SlideFooter :n="10" source="preuves/09_incident.md · 09_incident.png" />

<!--
Machnaoui · 0:45. [Clics : détection, retest, décision.] L'incident INC-01 reprend le constat de T1. L'accès indu est détecté à 21 h 15 min 49 s UTC. Le retest réussit à 21 h 17 min 08 s. À 21 h 29, la direction fictive décide la clôture dans l'exercice. Le RSSI qualifie et remonte, la direction décide, et le juridique examine les obligations réellement applicables. Aucun contact réel n'a été fait avec la CNDP ou la DGSSI. Ces horaires sont ceux de l'incident et ne doivent pas être confondus avec l'heure de vérification documentaire. Transition : les prochaines mesures du plan d'amélioration.
-->

---

# Recommandations et PACS

<div class="roadmap-kicker">PSSI approuvée dans le scénario · mesures métier à mettre en œuvre</div>
<div class="roadmap-row" v-click><div class="index">1</div><div class="head">Renforcer les accès</div><div class="body">Comptes individuels, MFA et revue des droits</div><div class="owner">DSI / RSSI</div></div>
<div class="roadmap-row" v-click><div class="index">2</div><div class="head">Protéger les données et la reprise</div><div class="body">TLS, chiffrement au repos, sauvegardes externes et tests réguliers</div><div class="owner">DSI</div></div>
<div class="roadmap-row" v-click><div class="index">3</div><div class="head">Traiter les risques métier</div><div class="body">R3 refusé ; accès F3 à réduire, contrôles qualité et contrats tiers à vérifier</div><div class="owner">Direction / RSSI / métiers</div></div>
<div class="caption" style="margin-top:23px">Arbitrage pédagogique · cotes cibles conditionnées aux preuves du PACS.</div>
<SlideFooter :n="11" source="Rapport §7 · annexes A et C" />

<!--
Machnaoui · 0:45. [Trois clics.] La PSSI est approuvée uniquement dans le jeu de rôle. Le PACS reste à exécuter : identités individuelles, MFA et revue des droits ; chiffrement et sauvegardes séparées ; contrôle des prestataires et de la qualité. R3 est refusé tant que les privilèges du prestataire F3 ne sont pas réduits et le risque recoté. Les autres cotes cibles restent conditionnées aux preuves de mise en œuvre. La maquette ne démontre ni ces mesures métier ni une haute disponibilité. Transition à Tarik pour le bilan.
-->

---

# Bilan et conclusion

<div class="metric-row" v-click>
  <div class="metric"><div class="num">6/6</div><div class="txt">tests techniques réussis<br>après correction</div></div>
  <div class="metric"><div class="num">1/1</div><div class="txt">exercice d'incident<br>réalisé</div></div>
  <div class="metric"><div class="num">1</div><div class="txt">non-conformité NC-01<br>corrigée</div></div>
  <div class="metric"><div class="num">11 s</div><div class="txt">temps de reprise<br>observé</div></div>
</div>
<div v-click>
  <div class="statement" style="margin:22px 0 11px">PSSI approuvée en simulation ; R3 refusé, autres cibles sous conditions.</div>
  <div class="caption" style="font-size:20px">Contrôles validés sur la maquette seulement · aucune certification ISO 27001.</div>
  <div class="notice" style="margin-top:22px">Contrôle du 05/12 : SHA-256 26/26 et résultats cohérents. Réserve : la fiche d'Abdellatif (17:43 GMT) précède les journaux du 02/12 (dès 21:13 UTC) ; revue indépendante non établie.</div>
</div>
<div class="thanks">Merci — Questions ?</div>
<SlideFooter :n="12" source="Rapport §6.3, §7.1, annexe C · preuves originales" />

<!--
Tarik · 0:50. [Clic 1 : résultats ; clic 2 : arbitrage et réserve.] Les six tests techniques réussissent après la correction de NC-01 ; T7 est un exercice. Le RTO de 11 secondes concerne un fichier fictif et une cible de 120 secondes. Dans le scénario, la PSSI est approuvée et R3 refusé ; aucune décision d'entreprise ou signature personnelle n'est attestée. Le 5 décembre, un contrôle en lecture seule a confirmé 26 empreintes sur 26 et la cohérence des résultats. La fiche attribuée à Abdellatif annonce pourtant 17:43 GMT le 2 décembre, avant le premier journal à 21:13 UTC et T1 à 21:15. L'indépendance de cette revue n'est donc pas établie. Merci.
-->
