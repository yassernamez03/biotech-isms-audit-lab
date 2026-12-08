# Présentation de l'AP Audit SGSI

Présentation Slidev de 12 diapositives avec notes orales en français. Le script fourni pour les diapositives 7–12 vise environ 15 minutes. Le navigateur conserve les étapes d'animation et les notes orales. Les exports PDF et PowerPoint montrent l'état final de chaque diapositive ; le PPTX standard contient des images de diapositives, pas des formes éditables.

## Utilisation

Dans `Presentation/` :

```powershell
npm ci
npm run dev
```

Ouvrir l'adresse locale indiquée par Slidev. Le mode présentateur est accessible par la barre de navigation ou par `/presenter/` ; il affiche les notes et le chronomètre. Espace ou flèche droite avancent d'un clic ; flèche gauche revient en arrière. Le projet fonctionne sans CDN ni API externe après installation des dépendances.

Répartition suggérée pour les diapositives 1–6 : Tarik (1–4), Machnaoui (5) et Yasser (6). Le script des diapositives 7–12 ne précise pas d'intervenant. Les indications de temps, de clic et de transition sont dans les notes de chaque diapositive.

## Construction et exports

```powershell
npm run build
npx slidev export --output exports/Presentation_AP_Audit_SGSI.pdf
npx slidev export --format pptx --with-clicks false --output exports/Presentation_AP_Audit_SGSI.pptx
```

Si Playwright ne trouve pas son navigateur, ajouter `--executable-path 'C:\Program Files\Google\Chrome\Application\chrome.exe'` aux deux commandes d'export. Le build web est dans `dist/`. Les étapes d'animation se voient dans Slidev ; le PDF et le PPTX gardent une page finale par slide.

## Sources et périmètre

Le contenu reprend `Report/main.tex`, les fichiers techniques `app.py`, `client.py` et `compose.yaml`, le guide ANSSI EBIOS RM fourni, les supports ENSET et les preuves d'audit. Les captures dans `public/evidence/` sont des copies binaires des originaux ; elles ne constituent pas de nouvelles preuves. Les résultats présentés concernent la maquette isolée.

Le 5 décembre 2026 à 15:39 UTC, un contrôle en lecture seule a confirmé les **26 empreintes SHA-256** du manifeste sur 26, ainsi que la cohérence des résultats T1 et T6 avec leurs sorties. L'empreinte globale des 28 fichiers du dossier `preuves/` était `7f85e3d8bdd923ec8dcd5e59a04b073d23fb5ef782fc15085403230ca36fe6c7`. La réserve de la slide 12 demeure : `preuves/11_verification.md` porte l'heure **17:43 GMT le 02/12/2026**, antérieure aux essais journalisés à partir de **21:15:49 UTC** le même jour. La vérification personnelle d'Abdellatif et son indépendance ne sont donc pas établies. Aucun original de `preuves/` n'a été modifié.

Les décisions de risque et l'approbation de la PSSI attribuées au rôle de direction de Tarik sont **simulées dans le scénario pédagogique**. R3 reste refusé. Aucune signature ou approbation personnelle n'est revendiquée.

## Vérification

Avec le serveur Slidev lancé sur le port 3030, `node qa/check-deck.mjs` parcourt les 12 slides dans Chromium, contrôle les étapes visuelles, les assets, la navigation arrière et l'absence d'erreur JavaScript. Pour un autre port, définir la variable `SLIDEV_URL`. Le PDF final a été rendu et inspecté page par page. L'archive PPTX contient 12 diapositives et ne présente aucune erreur d'intégrité ZIP.
