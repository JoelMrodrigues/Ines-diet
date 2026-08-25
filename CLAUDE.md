# Inès Basrour — site vitrine

Site vitrine d'une diététicienne-nutritionniste en téléconsultation.
Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · TypeScript.

## ⚠️ Règle n°1 — le design system

**Avant toute modification visuelle** (couleur, typo, espacement, rayon, ombre,
composant, nouvelle section), lire [docs/design-system.md](docs/design-system.md).
C'est la référence unique. Aucune décision visuelle ne se prend « au jugé ».

Les trois interdits :

1. **Jamais de valeur en dur.** Pas de `#3f5c3a`, `text-[15px]` ni `p-[26px]`
   inventé dans un composant. Toute couleur, police, ombre passe par un token
   déclaré dans `@theme` ([app/globals.css](app/globals.css)) et s'utilise via
   sa classe Tailwind (`bg-forest`, `font-serif`, `shadow-card`).
2. **Une valeur manquante n'est pas une permission.** Si le design system ne
   couvre pas le cas, s'arrêter et demander — ne pas improviser une variante.
3. **Réutiliser avant de créer.** Les composants de `components/ui/` couvrent
   déjà bouton, conteneur, surtitre, figure, modale, apparition au défilement.

*Dette résorbée le 25/08/2026 :* les états survol/clic des boutons sont
désormais des tokens (`forest-hover`, `forest-active`, `sage-soft-deep`) — plus
un seul hex en dur dans un composant.

## Où se trouve quoi

| Besoin | Fichier |
|---|---|
| Tokens de charte (couleurs, polices, ombres) | [app/globals.css](app/globals.css), bloc `@theme` |
| Spécification du design system | [docs/design-system.md](docs/design-system.md) |
| **Tous les textes du site** | [lib/content.ts](lib/content.ts) |
| Réglages du site (URL, indexation) | [lib/site-config.ts](lib/site-config.ts) |
| Métadonnées, polices, `<html>` | [app/layout.tsx](app/layout.tsx) |
| Composants réutilisables | [components/ui/](components/ui/) |
| Prise de rendez-vous | [components/booking/](components/booking/) |

**Les textes ne se codent pas en dur dans les composants.** Ils vivent dans
`lib/content.ts` et sont importés. Un composant qui affiche une chaîne écrite
directement dans son JSX est un bug.

## Polices

Chargées par `next/font/google` dans `app/layout.tsx` — auto-hébergées au build,
donc **aucune requête vers Google au chargement** (RGPD + performance).
Ne jamais les remplacer par un `<link>` vers `fonts.googleapis.com`.

| Rôle | Police | Token |
|---|---|---|
| Titres | Instrument Serif | `font-serif` |
| Texte courant | Karla | `font-sans` |
| Accents / surtitres | IBM Plex Mono | `font-mono` |

## Accessibilité — non négociable

Le site vise WCAG AA et plusieurs choix du code en dépendent. Ne pas les
« simplifier » sans comprendre le commentaire qui les accompagne :

- Contraste minimum 4,5:1 sur le texte, 3:1 sur les contours de boutons.
  Plusieurs tokens ont été volontairement assombris par rapport à la maquette
  (`--color-ink-muted`, `--color-line-button`) — le commentaire le dit.
- L'anneau de focus bicolore de `globals.css` est écrit **hors de tout
  `@layer`** pour l'emporter sur les utilitaires Tailwind. Ne pas le déplacer.
- `prefers-reduced-motion` neutralise toutes les animations. Toute nouvelle
  animation doit être couverte.
- Le zoom n'est jamais bloqué (`maximumScale` non fixé).
- Lien d'évitement « Aller au contenu » en tête de `<body>`.

## Vérifier son travail

Ne pas lancer `npm run build` : il coupe le serveur de dev en cours.
Utiliser `npx tsc --noEmit` et `npm run lint`.

Avant une mise en ligne, faire relire par l'agent `qa-securite`.
