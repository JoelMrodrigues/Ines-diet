# Design system — Inès Basrour

> **Source : export Claude Design « Charte graphique · v2 ».**
> Ce document reprend l'export, qui fait foi. Quand le code s'en écarte, c'est le
> code qui doit être corrigé — les écarts connus sont listés au § 8.

## 1. Couleurs

Tous ces tokens sont déclarés dans le bloc `@theme` de
[app/globals.css](../app/globals.css) et deviennent automatiquement des classes
Tailwind (`bg-cream`, `text-forest`…).

### Fonds

| Token | Valeur | Usage |
|---|---|---|
| `cream` | `#fdfbf7` | Fond de page, en-tête, modale |
| `sand` | `#f7f4ed` | Bandeau arguments, FAQ, pied de page |
| `sand-deep` | `#f2efe7` | Section « Mes services » |
| `mint` | `#eef3ec` | Section « Expertise » |
| `sage-soft` | `#e6ebe2` | Survol des boutons secondaires |
| `sage-soft-deep` | `#dae2d5` | Appui (clic) des boutons secondaires |

### Marque et textes

| Token | Valeur | Usage |
|---|---|---|
| `forest` | `#3f5c3a` | Vert principal : boutons, liens, sur-titres, fond du bloc Contact |
| `forest-hover` | `#345030` | Survol d'un bouton primaire |
| `forest-active` | `#2c4228` | Appui (clic) sur un bouton primaire |
| `sage` | `#7d9773` | Point du logo, filet des témoignages |
| `sage-link` | `#5d7455` | Survol des liens (5:1) |
| `ink` | `#232520` | Titres et texte courant |
| `ink-soft` | `#5c5f57` | Paragraphes secondaires |
| `ink-muted` | `#6c6f66` | Mentions, notes, légendes (5:1) |

### Cartes Expertise

Quatre teintes, **dans cet ordre** : crème, verte, jaune, rose.

| Token | Valeur |
|---|---|
| `card-cream` | `#fdfbf7` |
| `card-green` | `#dfeadb` |
| `card-yellow` | `#fbf0d8` |
| `card-pink` | `#f8ddd7` |

### Bordures et erreurs

| Token | Valeur | Usage |
|---|---|---|
| `line` | `#eae4d9` | Filet par défaut : cartes, sections |
| `line-strong` | `#cfc6b6` | Étiquettes, champs de saisie |
| `line-button` | `#8a8477` | Contour de bouton (3,6:1) |
| `error` | `#a63d2f` | Messages d'erreur (5,3:1) |
| `error-soft` | `#fbeae7` | Fond du bandeau d'erreur |

## 2. Typographie

Trois familles, trois rôles. Instrument Serif pour les titres et les chiffres,
Karla pour tout le texte courant et l'interface, IBM Plex Mono **uniquement**
pour les sur-titres et les légendes d'images.

| Token | Police | Graisses | Usage |
|---|---|---|---|
| `font-serif` | Instrument Serif | 400 + italique | Titres h1–h3, tarifs, chiffre du badge, citations en italique |
| `font-sans` | Karla | 400 / 500 / 600 / 700 | Corps de texte, navigation, boutons, formulaires |
| `font-mono` | IBM Plex Mono | 400 / 500 | Sur-titres (Eyebrow), étiquettes d'images en attente |

Chargement : `next/font/google` dans [app/layout.tsx](../app/layout.tsx),
auto-hébergé au build.

### Échelle

| Niveau | Taille · interligne |
|---|---|
| Titre de page (h1) | `clamp(2.125rem, 4.4vw, 3.5rem)` · 1.06 |
| Titre de section (h2) | `clamp(1.75rem, 5–5.2vw, 2.25–2.5rem)` |
| Titre de carte (h3) | 18 px / 16 px · 700 |
| Chapô (accroche du hero) | 17 px · 1.65 · `ink-soft` — 44 caractères maximum par ligne |
| Texte courant de section | 15,5 px · 1.6–1.7 |
| Texte de carte et de formulaire | 13,5–14 px |
| Sur-titre (Eyebrow) | 12 px · `0.14em` · `forest` |

## 3. Mise en page

Une seule largeur de contenu : **1080 px**, marges latérales 20 / 24 / 44 px
selon l'écran (`px-5 · sm:px-6 · md:px-11`). Les sections respirent de 64 px
(mobile) à 80 px.

### Blocs de section

Les sections colorées **ne sont pas des bandeaux pleine largeur** : ce sont des
blocs arrondis de 28 px posés dans la colonne, espacés de 24 px.

| Élément | Rayon | Classe |
|---|---|---|
| En-tête | `0 0 24 24` (arrondi vers l'intérieur) | `rounded-b-edge` |
| Sections Expertise, Services, FAQ, Contact | 28 px, `margin: 24px auto` | `rounded-block` + `my-6` |
| Pied de page | `24 24 0 0` | `rounded-t-edge` |

Trois règles qui vont avec :

- **gouttière latérale** sous 1080 px — 16 px, puis 24 px dès 640 px, centrage
  au-delà de 1128 px. Portée par la classe `.section-block` (globals.css), pas
  répétée dans chaque composant. **Ajout à l'export**, qui n'avait pas traité le
  petit écran : sans elle les blocs touchent le bord de l'écran, leurs angles se
  coupent contre la vitre, et surtout les coins arrondis de l'en-tête collant
  laissent voir la couleur du bloc qui défile dessous ;
- chaque section-carte porte une **bordure complète** (`border border-line`), et
  non plus un `border-y` de bandeau. Les marges verticales de deux sections
  voisines fusionnent : l'écart reste de 24 px, pas 48 ;
- un bloc arrondi dont les enfants touchent le bord a besoin de
  `overflow-hidden` (bandeau d'arguments, bloc Contact), sinon leurs angles
  droits repassent par-dessus la courbe. **Ne pas** l'ajouter ailleurs : il
  rognerait l'anneau de focus, qui déborde de 4 px hors de l'élément.

### Rayons

Trois tokens déclarés dans `@theme` ([app/globals.css](../app/globals.css)).

| Token | Valeur | Usage |
|---|---|---|
| `rounded-block` | 28 px | Blocs de section |
| `rounded-edge` | 24 px | En-tête et pied de page, du côté du contenu |
| `rounded-card` | 20 px | Carte posée dans une section |

Non encore nommés — écrits en dur dans les composants :

| Élément | Rayon |
|---|---|
| Photos | 12–24 px |
| Cartes internes (tuile Expertise) | 18 px |
| Boutons, étiquettes | pilule (`full`) |

La modale utilise le token `rounded-card` (20 px).

### Ombres

Une seule ombre douce, réservée aux éléments **détachés du fond** : badge,
modale, carte au survol.

| Token | Valeur |
|---|---|
| `shadow-card` | `0 8px 24px rgba(60, 50, 30, 0.08)` |

Variante « survol vert » sur les boutons primaires.

## 4. Composants

### Bouton — [components/ui/Button.tsx](../components/ui/Button.tsx)

| Variante | Repos | Survol | Appui |
|---|---|---|---|
| `primary` | Fond `forest`, texte crème | `forest-hover` + ombre verte, soulèvement 1 px | `forest-active`, enfoncement + `scale(0.97)` |
| `secondary` | Contour `line-button`, texte `forest` | Contour `forest`, fond `sage-soft` | Fond `sage-soft-deep` |

**Une seule action verte par écran visible.**

| Taille | Padding | Texte |
|---|---|---|
| `md` | 26 / 16 px | 15 px |
| `sm` (en-tête, cartes) | 20 / 11 px | 13,5 px |

### Liens de navigation

14 px `ink-soft`, **sans soulignement** : seule la couleur passe à `forest` au
survol (180 ms). Le bouton primaire en taille `sm` ferme la barre à droite.

Le menu mêle des **ancres de l'accueil** (`/#services`…) et un **lien de page**
(`/faq`, en dernier). Deux conséquences :

- les ancres s'écrivent `/#…` et non `#…`, sinon elles ne fonctionnent plus
  depuis `/faq` ;
- la page courante se repère par `aria-current="page"` **et** la couleur
  `forest` — jamais la couleur seule (WCAG 1.4.1).

### Étiquettes et sur-titre

Étiquettes non cliquables : contour `line-strong`, **jamais de fond coloré**.

### Carte service

Fond `sand-deep` · carte blanche · photo 200 px · tarif en serif 26 px · bouton
pleine largeur · soulèvement de 4 px au survol.

### Carte expertise

Fond `mint` · carte teintée, **sans bordure ni ombre** · photo 150 px.

### Bandeau d'arguments

Trois colonnes séparées par un filet d'1 px obtenu par `gap-px` sur fond `line`.
L'ensemble est un bloc arrondi de 20 px, bordé et rogné.

### Badge chiffré

Posé en débord de la photo du hero, **jamais ailleurs**.

**Écart assumé par rapport à l'export (01/09/2026) :** la photo du hero a été
retirée à la demande d'Inès. Le hero est donc une seule colonne de texte
(bornée à 46 rem) et le badge, qui n'avait de sens que posé sur la photo, a
disparu avec elle : son message « 100 % à distance, partout en France » est
passé dans la ligne de note sous les boutons. Si une photo revient dans le
hero, remettre le badge tel que décrit ci-dessus.

### Accordéon FAQ

Balises natives `<details>` / `<summary>` : clavier et référencement gratuits.
Cartes `cream` dans un bloc `sand`, chevron ▾ `forest` en 14 px.

**Écart assumé par rapport à l'export :** l'accordéon n'est plus une section de
l'accueil. Il occupe sa propre page, [/faq](../app/faq/page.tsx), atteinte par
l'entrée de menu « Besoin d'aide » — dernière du menu, après les ancres. Son
titre est donc un `<h1>` et non un `<h2>`. L'accueil s'arrête à Témoignages puis
Contact.

### Champs de formulaire — [components/booking/Field.tsx](../components/booking/Field.tsx)

Étiquette, mention `(facultatif)`, aide sous le champ, message d'erreur en
`error` sur fond `error-soft`.

### Bloc d'appel à l'action

Bloc `forest` de 28 px, photo en fond plein cadre, panneau `cream` centré
(rayon 24 px, 640 px max) : **le texte n'est jamais posé sur la photo**.

### Modale de rendez-vous

Voile `ink` 55 % flouté à 2 px, clic hors du panneau pour fermer. Panneau
`cream` de **520 px max**, rayon 20 px, apparition `modal-in` (180 ms, +8 px).
Deux variantes de contenu : rendez-vous et profil.

## 5. Mouvement

Le mouvement reste discret et cumulatif : couleur, soulèvement d'1 px au survol,
enfoncement au clic.

| Durée | Effet |
|---|---|
| 80 ms | Appui sur un bouton |
| 180 ms | Couleurs, ombres, survol |
| 200 ms | Soulèvement des cartes, chevron FAQ |
| 600 ms | Apparition au défilement (`Reveal`, +14 px) |

Tout est neutralisé si le visiteur a réglé son système sur « animations
réduites » (`prefers-reduced-motion`).

## 6. Accessibilité — non négociable

**Anneau de focus** : bicolore, contour blanc de 2 px + halo `forest` de 4 px.
Lisible sur crème comme sur le bloc vert.

Garde-fous :

1. Zone tactile minimale : 44 × 44 px.
2. Champs à 16 px sur mobile (sinon iOS zoome).
3. Contraste texte ≥ 4,5:1, contours de boutons ≥ 3:1.
4. Jamais la couleur seule pour porter une information.
5. Le contenu reste visible si le JavaScript ne s'exécute pas.
6. Le zoom n'est jamais bloqué.

## 7. Où c'est écrit

| Fichier | Contenu |
|---|---|
| [app/globals.css](../app/globals.css) | Tokens de couleur, polices, ombre, anneau de focus, classes de mouvement |
| [components/ui/](../components/ui/) | `Button`, `Container`, `Eyebrow`, `Figure`, `Modal`, `Reveal` |
| [lib/content.ts](../lib/content.ts) | Tous les textes du site : tarifs, FAQ, libellés de boutons |
| [app/layout.tsx](../app/layout.tsx) | Chargement des trois polices, métadonnées, lien d'évitement |

## 8. Écarts connus entre l'export et le code

Relevé au 25/08/2026. L'export fait foi : chaque ligne est un correctif à faire,
pas une variante acceptée.

**Réglés le 25/08/2026 :**

- **1 et 2** — sections colorées, en-tête et pied de page : appliqués. Les rayons
  sont devenus les tokens `rounded-block`, `rounded-edge` et `rounded-card`
  (§ 3) ;
- **4** — titre h1 ramené à `4.4vw` ([Hero.tsx:19](../components/Hero.tsx#L19)) ;
- **5** — modale à 520 px et `rounded-card`
  ([Modal.tsx:73](../components/ui/Modal.tsx#L73)) ;
- **6** — états survol/appui des boutons nommés `forest-hover`,
  `forest-active` et `sage-soft-deep`. L'export ne les nommait pas : les noms
  ont été créés ici, sur le modèle de `sand` / `sand-deep` déjà en place. Plus
  aucun hex en dur dans un composant (9 occurrences supprimées dans
  `Button`, `Header`, `BookingForm`, `BookingProvider`, `error`, `not-found`).

| # | Sujet | Export (v2) | Code aujourd'hui |
|---|---|---|---|
| 3 | Lien de navigation | Couleur seule, 180 ms | Filet vert `.nav-link::after` déroulé en 220 ms **+** couleur |
| 7 | Ordre du menu | Mon approche · **Mes services · Expertise** · FAQ · Contact | Mon approche · **Expertise · Mes services** · FAQ · Contact ([lib/content.ts:44](../lib/content.ts#L44)) |

Point de vigilance sur l'écart n° 7 : dans l'export, le menu annonce
« Mes services » avant « Expertise » alors que la page place Expertise en
premier — l'export s'est désynchronisé de ses propres sections. Le code a
raison ; **ne pas** appliquer cette ligne, c'est l'export qu'il faut corriger.

Point de vigilance sur l'écart n° 3 : supprimer le filet de la navigation fait
reposer l'état de survol sur la seule couleur. C'est admis pour une barre de
navigation (la règle WCAG 1.4.1 vise les liens noyés dans un paragraphe), mais
c'est un recul volontaire par rapport au code actuel — à trancher, pas à
appliquer machinalement.
