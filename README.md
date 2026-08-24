# Inès Chaumet — Diététicienne-Nutritionniste

Site vitrine réalisé avec **Next.js (App Router) + Tailwind CSS v4 + TypeScript**.

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrir <http://localhost:3000>.

## Organisation

| Dossier / fichier      | Rôle                                                              |
| ---------------------- | ----------------------------------------------------------------- |
| `app/layout.tsx`       | Structure HTML commune, polices, métadonnées                      |
| `app/page.tsx`         | Page d'accueil : assemble les sections                            |
| `app/globals.css`      | Charte graphique (couleurs, polices) sous forme de tokens Tailwind |
| `lib/content.ts`       | **Tous les textes et données** (tarifs, témoignages, liens…)      |
| `components/`          | Une section = un composant (`Hero`, `Pricing`…)                   |
| `components/ui/`       | Briques réutilisables (`Button`, `Container`, `Eyebrow`…)         |

## Modifier le contenu

Ouvrir `lib/content.ts` : chaque texte du site y est défini. Aucun composant à toucher
pour changer un tarif, un témoignage ou un numéro de téléphone.

## Images

Toutes les photos sont dans `public/images/` et référencées depuis `lib/content.ts`.
Voir `public/images/A_LIRE.md` pour la correspondance photo ↔ emplacement.

Le composant `components/ui/Figure.tsx` affiche la photo, ou un encart d'attente
discret si son `src` vaut `null` : le site ne casse jamais faute d'image.

## Feuille de route

- [x] Phase 1 — vitrine conforme à la maquette, avec les vraies photos
- [ ] Phase 2 — modales, animations
- [ ] Phase 3 — espace patient : demande de consultation, profil, suivi

## Avant la mise en ligne

- Retirer `robots: { index: false }` de `app/layout.tsx`.
- Compléter les pages légales (mentions, confidentialité, CGV).
- Vérifier les droits d'utilisation des photos (voir `public/images/A_LIRE.md`).

## Règles du projet

- Aucun secret dans le code : variables d'environnement (`.env.local`, jamais commité).
- Mobile-first, accessibilité WCAG AA.
- Relecture QA / sécurité avant chaque mise en ligne.
