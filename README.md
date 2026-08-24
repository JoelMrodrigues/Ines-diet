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

Les zones hachurées (`ImagePlaceholder`) sont des emplacements temporaires. Pour poser une
vraie photo : déposer le fichier dans `public/` et remplacer le composant par `next/image`.

## Feuille de route

- [x] Phase 1 — vitrine conforme à la maquette
- [ ] Phase 2 — modales, animations, vraies photos
- [ ] Phase 3 — espace patient : demande de consultation, profil, suivi

## Règles du projet

- Aucun secret dans le code : variables d'environnement (`.env.local`, jamais commité).
- Mobile-first, accessibilité WCAG AA.
- Relecture QA / sécurité avant chaque mise en ligne.
