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

Mais avant de parler de sécurité, il faut d'abord comprendre les activités que nous cherchons à protéger.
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

Cette méthode se déroule en cinq ateliers. Le premier permet de définir le contexte, les activités importantes et les besoins de sécurité. Le deuxième identifie les sources de risque, comme un concurrent ou un hacktiviste.

Les troisième et quatrième ateliers permettent d'étudier les chemins possibles et les différents scénarios de risque. 
Enfin, le cinquième atelier consiste à définir les mesures de sécurité et à préparer les décisions concernant les risques.

En parallèle, nous nous sommes appuyés sur plusieurs normes ISO. L'ISO 27001 définit les exigences d'un SGSI. L'ISO 27005 concerne la gestion des risques. Les normes ISO 27007 et 27008 servent de référence pour la conduite et l'évaluation des audits.

Nous avons également utilisé les normes 27002, 27004 et 27035 pour les mesures de sécurité, leur suivi et la gestion des incidents. Enfin, l'ISO 27006 concerne les organismes de certification. 

Après cette analyse, nous avons retenu plusieurs risques que nous allons maintenant présenter.
-->

---

# Huit risques, dont trois scénarios ajoutés

<RiskMatrix :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="caption" style="margin-top:7px">R1–R5 : cas EBIOS · R6–R8 : hypothèses · R3 refusé dans l'arbitrage simulé</div>
<SlideFooter :n="4" source="Rapport §3.4–3.5 et annexe C · cotations initiales" />

<!--
À partir de l'analyse EBIOS, nous avons retenu huit scénarios de risque. Les cinq premiers, de R1 à R5, proviennent du cas étudié dans le guide de l'ANSSI.

Nous avons ensuite ajouté trois scénarios pour compléter notre étude : R6 concerne les données cliniques, R7 les informations liées au contrôle qualité et R8 la modification des résultats de recherche.

Ces trois derniers scénarios sont des hypothèses que nous avons proposées.

Pour évaluer les risques, nous utilisons deux critères : la gravité, notée G, et la vraisemblance, notée V. Chaque critère est évalué sur une échelle de 1 à 4.

Le score est obtenu en multipliant les deux valeurs. Les couleurs permettent ensuite de distinguer les risques acceptables, tolérables et inacceptables, selon notre convention de classement.

Le point le plus important est le risque R3, qui concerne les privilèges trop importants accordés au prestataire informatique F3. Avec un score de 12, ce risque reste inacceptable.

Dans notre scénario, la direction décide donc de le refuser tant que les privilèges ne sont pas réduits.

Maintenant que les risques sont identifiés, nous allons voir dans quel périmètre l'audit a été réalisé.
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
Avant de commencer les tests, nous avons défini précisément le périmètre et les conditions de l'audit. L'autorisation limite nos interventions à trois conteneurs Docker.

Dans notre exercice, représente la direction et représente la DSI, notamment pour la partie technique. De mon côté, je suis désigné comme RSSI et vérificateur dans la fiche de l'exercice. Cependant, l'indépendance de cette vérification reste un point à clarifier dans notre rapport.

Nous avons également étudié le cadre juridique marocain. La loi 09-08 concerne la protection des données personnelles, tandis que la loi 28-13 concerne les personnes participant aux recherches biomédicales. Nous avons aussi examiné la loi 05-20 sur la cybersécurité, la loi 07-03 concernant les infractions liées aux systèmes informatiques, ainsi que le RGPD si son champ d'application est concerné.

Il faut préciser qu'une déclaration auprès de la CNDP et la notification d'une violation de données sont deux obligations différentes. Le délai de 72 heures du RGPD ne s'applique donc pas automatiquement à toutes les situations.

Après avoir défini ce cadre, passons maintenant à l'environnement technique utilisé pour réaliser les tests.
-->

---

# Architecture de notre maquette

<LabArchitecture :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="architecture-facts">Python 3.12 · Docker Compose · contrôle d'accès par rôle · volumes persistants</div>
<SlideFooter :n="6" source="compose.yaml · app.py · preuves/01_environnement.png" />

<!--
Pour réaliser nos tests, nous avons créé une maquette avec Docker Compose. Elle contient trois services développés en Python : partner, rd et prod.

Le service partner représente un partenaire externe, le service rd représente l'environnement de recherche, et le service prod représente l'environnement de production.
Nous avons séparé ces services en deux réseaux internes.
Le réseau rdnet relie partner et rd, tandis que prodnet est réservé au service de production.

Nous avons ensuite vérifié que le service partner ne pouvait pas accéder directement au service prod. Le test confirme que cette communication est bloquée au niveau réseau.

Cette maquette nous permet donc de vérifier certains principes de cloisonnement et de contrôle d'accès.

s'agit d'un environnement simplifié. Il ne représente pas l'ensemble des systèmes industriels d'une véritable usine de fabrication de vaccins.

Maintenant que notre environnement est prêt, nous allons passer aux tests de sécurité et aux premiers résultats de l'audit.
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
Le problème d’accès et sa correction · 3 minutes

Merci Yassir pour cette présentation de la maquette.

Je vais maintenant présenter les résultats de nos tests. Nous allons voir les problèmes trouvés, les corrections, puis les actions qui restent à faire.

Nous commençons par le premier test, appelé T1. Ce test répond à une question simple : **qui peut lire les résultats de recherche ?**

La règle est simple : seule l’équipe de recherche et développement, appelée R&D, doit pouvoir lire le résultat complet. Chaque personne doit avoir seulement les accès utiles pour son travail.

[Clic : montrer les résultats avant la correction.]

Avant la correction, cette règle n’était pas bien appliquée.

Le laboratoire et le prestataire informatique pouvaient lire le résultat complet. Pourtant, ils ne devaient pas avoir cet accès.

Le serveur renvoyait le code 200. Ce code veut dire que la demande est acceptée.

Dans ce cas, ce n’était donc pas un bon résultat : le serveur acceptait une demande qui devait être refusée.

Nous avons appelé ce problème NC-01. Cela veut simplement dire que nous avons trouvé un écart entre la règle prévue et le fonctionnement réel.

Les données utilisées étaient fictives. Mais ce test montre un problème qui pourrait être grave avec de vrais résultats de recherche.

[Clic : montrer les résultats après la correction.]

Pour corriger ce problème, nous avons activé le réglage strict des accès. Sur la diapositive, ce réglage s’appelle RD_STRICT. Il passe de zéro à un.

Ensuite, nous avons refait le test pour vérifier la correction.

Cette fois, une personne qui n’est pas connectée reçoit le code 401. Cela veut dire qu’elle doit d’abord se connecter.

L’équipe R&D reçoit le code 200. Elle peut donc lire le résultat, comme prévu.

Le laboratoire et le prestataire informatique reçoivent le code 403. Cela veut dire que leur accès est refusé.

[Clic : montrer la conclusion.]

Le résultat est donc conforme à la règle : seule l’équipe R&D peut lire le résultat complet.

Pour les personnes sans compte et pour la R&D, le tableau indique « non mesuré » avant la correction. Nous ne pouvons donc pas dire quel était leur résultat à ce moment-là.

**L’idée à retenir est simple : nous avons trouvé un accès trop large, nous l’avons corrigé, puis nous avons vérifié la correction.**

[Pause.]

Passons maintenant aux autres tests.
-->

---

# T2 à T5 : les autres contrôles

<ControlSummary :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="caption" style="margin-top:20px">T2 : champ <code>result</code> absent · T3 : réseau inaccessible · T4 : <code>VALIDATED → HOLD</code> par qualité · T5 : logs applicatifs</div>
<SlideFooter :n="8" source="preuves/04_partage.txt · 05_cloisonnement.txt · 06_integrite.txt · 07_journalisation.txt" />

<!--
Les autres contrôles · 3 minutes

Cette diapositive présente quatre autres tests : T2, T3, T4 et T5.

Pour les retenir facilement, nous pouvons utiliser quatre mots : **partager, séparer, protéger et garder une trace.**

[Clic : montrer T2 et T3.]

Le test T2 concerne le partage des données.

Une équipe peut avoir besoin de certaines informations sans avoir besoin de tout voir.

Par exemple, le laboratoire peut connaître l’étude et son état. Mais il ne doit pas lire le résultat complet de la recherche.

Dans notre test, le laboratoire reçoit bien une réponse avec le code 200. Cependant, le champ qui contient le résultat complet est absent.

Le prestataire informatique reçoit le code 403 : son accès est refusé.

Ce test montre donc que nous pouvons partager une partie des données tout en protégeant le reste.

Le test T3 concerne la séparation des réseaux.

Le but est de vérifier qu’un service partenaire ne peut pas joindre directement le service de production.

Nous avons d’abord vérifié que les services de recherche et de production fonctionnaient bien.

Ensuite, nous avons essayé de joindre la production depuis le service partenaire.

Cette tentative a échoué : le réseau était inaccessible depuis ce service.

Cela montre que, dans notre maquette, la séparation prévue fonctionne.

[Clic : montrer T4 et T5.]

Le test T4 concerne la modification d’un lot.

Un lot correspond ici à un groupe de produits suivi dans le système.

Nous avons vérifié qui pouvait changer son état.

Le rôle de production a essayé de le modifier. Le système a refusé cette demande avec le code 403.

En revanche, le rôle qualité a pu faire passer le lot de VALIDATED à HOLD.

En mots simples, le lot passe de « validé » à « en attente ».

Après cette action, nous avons relu les données. Le nouvel état était bien enregistré.

Enfin, le test T5 concerne les journaux. Ce sont les fichiers qui gardent une trace des actions.

Nous y retrouvons l’heure, le rôle utilisé, l’action et le résultat.

Cela aide à comprendre ce qui s’est passé lorsqu’un problème apparaît.

Dans les journaux examinés, nous n’avons pas trouvé le jeton de connexion utilisé pour les tests. C’est un bon point, car ce jeton doit rester secret.

Ces journaux restent toutefois des fichiers de notre application. Nous n’avons pas démontré qu’ils étaient impossibles à modifier.

**Ces quatre tests montrent donc comment limiter le partage, séparer les accès, protéger les changements et suivre les actions.**

Voyons maintenant ce qui se passe quand des données sont perdues.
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
La sauvegarde et la reprise · 2 minutes 30

Protéger les données, c’est aussi pouvoir les retrouver après un problème.

Une mauvaise manipulation ou une panne peut rendre un fichier inutilisable. Il faut donc vérifier que la sauvegarde permet vraiment de reprendre le travail.

C’est le but du test T6.

[Clic : montrer les étapes.]

Nous avons suivi quatre étapes.

D’abord, nous avons fait une sauvegarde du fichier du lot.

Ensuite, nous avons simulé la perte de ce fichier.

Puis, nous avons remis le fichier en place à partir de la sauvegarde.

Enfin, nous avons vérifié les données et le fonctionnement du service.

**Nous n’avons donc pas seulement créé une sauvegarde : nous avons testé son utilisation.**

[Clic : montrer le graphique.]

Notre objectif pour cet exercice était de reprendre le service en moins de 120 secondes, soit deux minutes.

Le temps observé est de 11 secondes.

Sur le graphique, la barre verte montre ces 11 secondes. La limite à droite représente notre objectif de 120 secondes.

Le résultat est donc meilleur que l’objectif fixé pour ce test.

[Clic : montrer les vérifications.]

Mais retrouver un fichier rapidement ne suffit pas. Il faut aussi vérifier que c’est le bon fichier.

Nous avons donc comparé les empreintes numériques des fichiers. La méthode utilisée s’appelle SHA-256.

Une empreinte permet de vérifier si le contenu a changé.

Les deux empreintes étaient identiques. Le fichier retrouvé correspondait donc au fichier sauvegardé.

Le service répondait aussi avec le code 200, et le lot avait retrouvé son état VALIDATED, c’est-à-dire « validé ».

Dans cet exercice, nous n’avons pas perdu de données entre la sauvegarde et la perte simulée. La raison est simple : la sauvegarde avait été faite juste avant.

Avec une sauvegarde plus ancienne, le résultat pourrait être différent.

Les 11 secondes concernent donc ce fichier et cette maquette. Cela ne veut pas dire qu’une vraie usine pourrait toujours reprendre en 11 secondes.

**Le point à retenir est le suivant : une sauvegarde est utile si nous savons la remettre en place et vérifier son contenu.**

Passons maintenant à la gestion d’un incident.
-->

---

# T7 : exercice de gestion d'incident

<div class="caption" style="font-size:21px;margin-top:-9px">INC-01 · 02/12/2026 · heures UTC</div>
<IncidentTimeline :step="$clicks" />
<span v-click class="click-anchor"></span><span v-click class="click-anchor"></span><span v-click class="click-anchor"></span>
<div class="incident-note">Un circuit de décision testé sur un scénario fictif, lié à l'accès indu de T1.</div>
<SlideFooter :n="10" source="preuves/09_incident.md · 09_incident.png" />

<!--
La gestion de l’incident · 2 minutes

Jusqu’ici, nous avons surtout parlé des tests techniques.

Mais lorsqu’un problème apparaît, il faut aussi savoir qui agit, qui informe et qui prend la décision.

Nous avons donc réalisé un exercice de gestion d’incident, appelé INC-01.

Cet exercice reprend le problème d’accès trouvé pendant le test T1.

[Clic : montrer la détection.]

Le 2 décembre, à 21 heures, 15 minutes et 49 secondes, nous détectons l’accès qui ne devait pas être possible.

La première étape est de comprendre le problème : quel accès est ouvert, quelles données sont concernées et quelle règle n’est pas respectée.

[Clic : montrer le nouveau test.]

Après la correction, nous refaisons le test.

À 21 heures, 17 minutes et 8 secondes, le nouveau test réussit. Les accès sont maintenant limités comme prévu.

Il est important de vérifier le résultat avant de dire que le problème est résolu.

[Clic : montrer la décision.]

À 21 heures 29, la direction fictive décide de fermer l’incident dans le cadre de l’exercice.

Les rôles sont répartis.

Le responsable de la sécurité analyse le problème et informe la direction.

L’équipe informatique applique la correction.

La direction prend la décision.

La personne chargée des questions de droit examine les obligations qui peuvent s’appliquer.

Tout cela reste un exercice avec des données fictives. Aucun contact réel n’a été fait avec la CNDP ou la DGSSI.

**La phrase à retenir est : détecter, corriger, vérifier, puis décider.**

Cet exercice nous aide aussi à voir les actions à prévoir pour la suite.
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
Les actions à faire · 2 minutes 30

Les tests donnent des résultats utiles, mais le travail ne s’arrête pas là.

Cette diapositive présente notre plan d’action, appelé PACS.

Pour le retenir, nous avons trois priorités : **les accès, les données et les risques.**

[Clic : montrer la première priorité.]

La première priorité est de renforcer les accès.

Chaque personne doit avoir son propre compte. Cela permet de savoir plus facilement qui a fait une action.

Nous proposons aussi d’ajouter une deuxième vérification lors de la connexion. C’est ce que l’on appelle le MFA.

Par exemple, en plus du mot de passe, la personne doit donner un code reçu dans une application.

Enfin, il faut revoir les droits régulièrement.

Une personne qui change de poste n’a pas forcément besoin de garder ses anciens accès. Il faut donc vérifier que les droits correspondent toujours à son travail.

[Clic : montrer la deuxième priorité.]

La deuxième priorité est de protéger les données et de préparer la reprise.

Nous recommandons de chiffrer les données pendant leur envoi et lorsqu’elles sont stockées.

En mots simples, le chiffrement rend les données illisibles sans la bonne clé.

Nous recommandons aussi de garder des sauvegardes séparées du système principal.

Ainsi, un problème sur le système principal ne touche pas forcément la sauvegarde.

Ces sauvegardes doivent être testées régulièrement, comme nous l’avons fait avec le test T6.

[Clic : montrer la troisième priorité.]

La troisième priorité est de traiter les risques qui restent.

Le risque R3 concerne une fuite de données par le prestataire F3.

Dans notre scénario, ce risque reste refusé. Cela veut dire que son niveau est encore trop élevé pour être accepté.

Il faut donc réduire les accès du prestataire, vérifier les mesures prises, puis évaluer de nouveau le risque.

Nous devons aussi vérifier les contrôles qualité et les contrats avec les partenaires.

La politique de sécurité, appelée PSSI, a été approuvée dans notre scénario pédagogique.

Mais approuver une règle ne veut pas dire que toutes les actions sont déjà réalisées.

Ces actions restent à mettre en place et à vérifier avec des preuves.

**Notre plan est donc simple : mieux contrôler les accès, mieux protéger les données et réduire les risques restants.**

Je termine avec le bilan.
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
Le bilan et la conclusion · 2 minutes

Pour terminer, voici les principaux résultats de notre travail.

[Clic : montrer les chiffres.]

Après la correction, les six tests techniques sont réussis.

Nous avons aussi réalisé un exercice de gestion d’incident.

Nous avons trouvé un problème d’accès, appelé NC-01, puis nous avons vérifié sa correction.

Enfin, nous avons observé un temps de reprise de 11 secondes pendant notre test de restauration.

Ces résultats montrent que les contrôles testés fonctionnent sur notre maquette.

[Clic : montrer les limites.]

Il faut toutefois garder plusieurs limites en tête.

Les tests ont été faits sur une maquette avec des données fictives. Ils ne donnent pas une certification ISO 27001.

Dans notre scénario, la politique de sécurité est approuvée, mais le risque R3 reste refusé. Les autres objectifs dépendent encore des actions à réaliser.

Nous avons également vérifié les empreintes des fichiers de preuve le 5 décembre. Les 26 empreintes vérifiées correspondaient aux valeurs attendues.

Cependant, il reste un point à clarifier dans les documents.

La fiche de vérification attribuée à Abdellatif indique 17 heures 43, alors que les premiers journaux des essais commencent après 21 heures, le même jour.

La fiche porte donc une heure plus ancienne que les essais qu’elle est censée vérifier.

Nous ne pouvons pas confirmer, avec cette fiche, qu’une vérification indépendante a été faite après les tests.

Pour conclure, notre travail suit une suite simple : **trouver les problèmes, les corriger, vérifier les résultats et prévoir la suite.**

La sécurité demande un suivi régulier. Les accès, les sauvegardes et les risques doivent être revus dans le temps.

Merci pour votre attention. Nous sommes prêts à répondre à vos questions.
-->
