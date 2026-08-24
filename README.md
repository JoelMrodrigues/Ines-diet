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

## Variables d'environnement

Copier `.env.example` en `.env.local`. Aucune n'est obligatoire en
développement : le site fonctionne avec les valeurs par défaut.

| Variable                      | Rôle                                                     |
| ----------------------------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`        | Adresse publique, pour les liens de partage et le sitemap |
| `NEXT_PUBLIC_SITE_INDEXABLE`  | `true` autorise Google à référencer le site               |

## Avant la mise en ligne

### Bloquants

- [ ] **Brancher l'envoi des demandes de rendez-vous** (repère `🚧` dans
      `app/actions/booking.ts`). En l'état, le formulaire annonce « Demande
      envoyée » alors que personne ne reçoit rien : chaque patient est perdu.
- [ ] **Témoignages** (`lib/content.ts`) — ceux affichés viennent de la
      maquette, ce sont des exemples. Publier de faux avis attribués à des
      personnes nommées est une pratique commerciale trompeuse. Les remplacer
      par de vrais avis avec accord écrit, ou retirer la section.
- [ ] **Mentions légales et CGV** — n° ADELI, SIRET, adresse, hébergeur.
      Obligatoire (LCEN art. 6-III).
- [ ] **Politique de confidentialité** — la trame est écrite, il reste
      l'identité et l'adresse e-mail de contact d'Inès à renseigner.

### À renseigner

- [ ] Liens Instagram et LinkedIn réels (`lib/content.ts` → `site.social`) —
      ils pointent aujourd'hui vers les pages d'accueil des plateformes.
- [ ] Adresse e-mail de secours affichée si l'envoi échoue
      (`lib/content.ts` → `booking.fallback`).
- [ ] Faire relire les réponses de la FAQ par Inès : elles l'engagent,
      notamment sur le remboursement et l'annulation.
- [ ] Vérifier les droits d'utilisation des photos
      (voir `public/images/A_LIRE.md`).

### Le jour du lancement

- [ ] Définir `NEXT_PUBLIC_SITE_INDEXABLE=true` et `NEXT_PUBLIC_SITE_URL` chez
      l'hébergeur. **C'est le seul geste côté code** : ce réglage pilote à la
      fois la balise `robots` des pages et le fichier `robots.txt`
      (voir `lib/site-config.ts`).
- [ ] Relecture finale par l'agent `qa-securite`.

## Règles du projet

- Aucun secret dans le code : variables d'environnement (`.env.local`, jamais commité).
- Mobile-first, accessibilité WCAG AA.
- Relecture QA / sécurité avant chaque mise en ligne.
