# Galerie Azurine — site web

Site vitrine de la **Galerie Azurine**, galerie d'art (fictive) située près du port de Nice et consacrée à la peinture expressionniste et méditerranéenne.
Projet de Licence 3 — Université Côte d'Azur — Irmak Diren et Sena Eris.
**Étape 2** : intégration de la maquette graphique. **Étape 3** : référencement naturel (SEO / SXO) et accessibilité (WCAG 2.1 niveau AA).

- Site en ligne : https://irmakdiren.github.io/galerie-azurine/
- Maquette Figma (étape 1) : https://www.figma.com/design/HSxMldJ6epFSlYWjUEFkRc
- Prototype interactif : https://www.figma.com/proto/HSxMldJ6epFSlYWjUEFkRc?node-id=6-4&starting-point-node-id=6:4

## Pages

| Page | Fichier |
| --- | --- |
| Accueil | `index.html` |
| Collection (avec filtres) | `collection.html` |
| Fiches des 6 œuvres | `oeuvres/*.html` |
| Expositions | `expositions.html` |
| La galerie | `galerie.html` |
| Visite & contact (formulaire d'inscription) | `contact.html` |
| Confirmation d'inscription | `merci.html` |
| Mentions légales et déclaration d'accessibilité | `mentions-legales.html` |
| Plan du site | `plan-du-site.html` |
| Page d'erreur 404 personnalisée | `404.html` |

## Respect de la charte graphique

La transcription reprend fidèlement la maquette Figma :

- **Logo** : soleil et vagues (`assets/img/logo.svg`), favicon dérivé.
- **Couleurs** : Encre `#141414`, Papier `#FAF8F4`, Bleu Azur `#2340A0`, Bleu survol `#152B73`, Ocre `#D9A23A`, Lin `#F0EBE1`, Gris texte `#5B5B5B`, Bordure `#CFC7B8` ; ajoutées à l'étape 3 pour l'accessibilité : Bordure champ `#857C6C`, Texte indicatif `#6B6B6B`, Erreur `#B42318`.
- **Typographies** : Instrument Serif (titres) et Manrope (textes), hébergées localement dans `assets/fonts/`.
- **Composants** : boutons (principal, action, secondaire) avec états survol et « pressé » (ocre), cartes d'œuvres avec survol, champs de formulaire avec état focus, en-tête fixe au défilement.

## Responsive — mobile first

Les styles de base sont écrits pour le smartphone ; les media queries élargissent la mise en page :

- `≥ 600 px` : grilles sur 2 colonnes, boutons côte à côte ;
- `≥ 768 px` : tablette, marges et titres agrandis ;
- `≥ 1024 px` : desktop, menu horizontal, mises en page en deux colonnes, grilles sur 3 colonnes.

Sur mobile, le menu s'ouvre avec le bouton « hamburger » (accessible au clavier, touche Échap pour fermer).

## Technologies

HTML5, CSS3 et un petit fichier JavaScript (`assets/js/main.js`) pour le menu mobile, les filtres de la collection, les messages d'erreur du formulaire, le focus de la carte et la personnalisation de la page de confirmation. Aucun framework, aucune dépendance. Sans JavaScript, le site reste entièrement utilisable.

## Validation W3C

Toutes les pages HTML et la feuille de style ont été vérifiées avec le validateur du W3C (Nu Html Checker) : **0 erreur, 0 alerte**.

- HTML : https://validator.w3.org/
- CSS : https://jigsaw.w3.org/css-validator/

## Étape 3 — Référencement naturel (SEO / SXO)

- Titres de page uniques (≤ 65 caractères) et méta-descriptions uniques (110 à 160 caractères) ; mots-clés dans les H1.
- Balises canoniques, Open Graph et carte Twitter (images de partage 1200 × 630 dans `assets/img/og/`).
- Données structurées schema.org en JSON-LD : `ArtGallery`, `WebSite`, `CollectionPage`, `ExhibitionEvent`, `VisualArtwork`, `BreadcrumbList`.
- `sitemap.xml` (avec images), `robots.txt`, plan du site HTML, page 404 personnalisée, `noindex` sur les pages de confirmation et d'erreur.
- Performance : images WebP responsives (`srcset` / `sizes` exacts, variantes 480, 660 et 800 px), image principale prioritaire (`fetchpriority`), chargement différé, `font-display: swap`, aucun décalage de mise en page.

## Étape 3 — Accessibilité (WCAG 2.1 niveau AA)

- Focus clavier contrasté sur tous les éléments (8,6:1), jamais masqué par l'en-tête fixe, y compris dans la carte OpenStreetMap.
- Formulaire : champs obligatoires signalés, aide au format, `autocomplete`, messages d'erreur écrits sous chaque champ et reliés au champ (`aria-invalid`, `aria-describedby`).
- Contrastes vérifiés (texte ≥ 4,5:1, composants ≥ 3:1), menu mobile et filtres annoncés aux lecteurs d'écran (`aria-expanded`, `aria-pressed`, zone `aria-live`).
- Lien d'évitement, structure sémantique (en-tête, navigation, contenu, pied de page), fil d'Ariane, plan du site, déclaration d'accessibilité.

| Test (6 décembre 2026) | Résultat |
| --- | --- |
| W3C Nu Html Checker (15 pages HTML + SVG) | 0 erreur, 0 avertissement |
| W3C CSS (moteur du validateur Jigsaw) | 0 erreur, 0 avertissement |
| axe-core, WCAG 2.0 / 2.1 / 2.2 A et AA (15 pages, mobile et desktop) | 0 violation |
| Lighthouse mobile (8 pages) | Accessibilité 100, Bonnes pratiques 100, SEO 100, Performance 94 à 100 |
| Affichage à 320 px, espacement du texte (WCAG 1.4.10, 1.4.12) | 15 / 15 pages conformes |

Le tableau d'audit complet (mesures, lignes de code, grille des 50 critères WCAG 2.1 A et AA, tests) est dans [`docs/audit-seo-accessibilite.xlsx`](docs/audit-seo-accessibilite.xlsx) (version PDF : [`docs/audit-seo-accessibilite.pdf`](docs/audit-seo-accessibilite.pdf)).

## Publication

Le site est publié avec **GitHub Pages** (branche `main`, dossier racine).

## Crédits

Images créées pour ce projet avec un outil de génération d'images (Figma AI). Polices sous licence SIL Open Font License. Plan © contributeurs OpenStreetMap.
