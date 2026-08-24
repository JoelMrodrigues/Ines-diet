# Phase 2 — Plan d'exécution

**Objectif :** transformer la vitrine en site qui convertit — un visiteur doit pouvoir
demander un rendez-vous sans quitter la page — et lui donner la finition d'un vrai site
professionnel.

**Décisions prises (2026-08-24) :**

- Prise de rendez-vous → **modale avec formulaire**, demande envoyée par e-mail à Inès.
- Animations → **sobres**, adaptées à une profession de santé.

---

## Étape 1 — La modale de prise de rendez-vous

C'est le cœur de la phase 2. Tout le reste peut attendre, pas ça : aujourd'hui, cliquer
« Prendre rendez-vous » ne fait rien.

### 1.1 Un composant `Modal` réutilisable et accessible

Base : la balise HTML `<dialog>` native. Elle gère gratuitement le piégeage du focus,
la touche Échap et l'arrière-plan inerte — trois choses qu'on implémente mal à la main.

À vérifier : ouverture/fermeture, focus qui revient sur le bouton d'origine à la
fermeture, défilement de la page bloqué pendant l'ouverture, fermeture au clic sur le
fond, `aria-labelledby` sur le titre.

Ce composant servira ensuite aux autres modales (détail d'un service, profil patient).

### 1.2 Le formulaire

Champs : prénom + nom, e-mail, téléphone (facultatif), disponibilités souhaitées,
message libre, case de consentement RGPD.

⚠️ **Point réglementaire important.** Inès est professionnelle de santé : si le
formulaire invite à décrire un problème médical, on collecte des **données de santé**,
catégorie protégée par l'article 9 du RGPD, avec des obligations lourdes (hébergeur
certifié HDS, registre de traitement, etc.).

→ On évite complètement le sujet : pas de champ « motif de consultation », et une
mention explicite sous le champ message — « merci de ne pas détailler ici votre
situation médicale, nous en parlerons lors de la consultation ». Le message sert
uniquement à organiser le rendez-vous.

### 1.3 L'envoi

- **Server Action Next.js** — le traitement reste côté serveur, aucune clé exposée
  au navigateur.
- **Validation en double** : côté navigateur pour le confort, **et côté serveur** avec
  Zod. Ne jamais faire confiance aux données reçues, même venant de son propre
  formulaire.
- **Envoi via Resend** — gratuit jusqu'à 3 000 e-mails par mois, largement suffisant.
  Clé API en variable d'environnement (`.env.local`), **jamais dans le code**.
- **Anti-spam** : champ piège invisible (« honeypot ») + limitation du nombre d'envois
  par adresse IP. Sans ça, un formulaire public se fait inonder en quelques jours.
- **Aucun stockage** : la demande part par e-mail et n'est enregistrée nulle part.
  Moins de données conservées = moins d'obligations RGPD. Le stockage viendra en
  phase 3, avec l'espace patient.

### 1.4 Les retours à l'utilisateur

Trois états à traiter, souvent oubliés : **envoi en cours** (bouton désactivé + libellé
« Envoi… »), **succès** (message de confirmation avec le délai de réponse annoncé),
**échec** (message clair + adresse e-mail de secours affichée). Un formulaire qui échoue
en silence fait perdre un patient.

### 1.5 Branchement

Les 6 boutons du site (`lib/content.ts`) pointent aujourd'hui vers `#contact`.
Ils déclencheront la modale. « Renseigner mon profil » ouvrira la même modale avec un
message d'introduction différent, en attendant le vrai questionnaire de la phase 3.

---

## Étape 2 — Les animations

Toutes conditionnées à `prefers-reduced-motion` : un visiteur qui a réglé son système
sur « animations réduites » (migraines, troubles vestibulaires) ne doit rien voir bouger.
Le socle est déjà en place dans `app/globals.css`.

1. **Apparition au défilement** — les sections montent de quelques pixels en
   s'éclaircissant. Via `IntersectionObserver`, sans bibliothèque externe.
2. **Cartes au survol** — léger soulèvement et ombre douce sur les cartes Expertise
   et Services.
3. **En-tête compact** — au défilement, l'en-tête se colle en haut et réduit sa hauteur.
   Le bouton « Prendre rendez-vous » reste ainsi toujours accessible.
4. **Boutons** — transition de couleur déjà en place, à affiner.

Contrainte : aucune bibliothèque d'animation (Framer Motion pèse ~50 Ko). CSS et
`IntersectionObserver` suffisent largement pour ce niveau de sobriété.

---

## Étape 3 — Finitions professionnelles ✅

1. ~~**Alléger les photos**~~ — **inutile, vérifié.** Le plan supposait qu'il
   fallait convertir les PNG en WebP. Mesure faite : `next/image` convertit
   déjà les images à la volée et sert **70 Ko au lieu de 736 Ko** aux
   navigateurs modernes, en repliant automatiquement sur le PNG pour les
   anciens. Les visiteurs n'ont donc rien à gagner à une conversion.
   Seul reliquat : les 2,4 Mo de fichiers sources dans le dépôt. Sans effet
   sur la vitesse du site, à traiter seulement si le dépôt devient lourd.
2. ✅ **Favicon et icônes** — `app/icon.svg` pour les navigateurs,
   `app/apple-icon.tsx` pour l'écran d'accueil iPhone (iOS refuse le SVG, le
   PNG est donc généré au build).
3. ✅ **Partage sur les réseaux** — `app/opengraph-image.tsx` génère la
   vignette 1200 × 630 affichée sur Instagram, WhatsApp ou LinkedIn.
4. ✅ **Référencement** — `metadataBase`, mots-clés, `sitemap.ts`, `robots.ts`
   et données structurées schema.org (`Dietitian` + `FAQPage`) dans
   `components/StructuredData.tsx`.
5. ✅ **Section FAQ** — six questions, en accordéon `<details>`/`<summary>`
   natif, sans JavaScript. Reprises dans les données structurées : Google peut
   les afficher directement dans ses résultats.

### Un seul interrupteur pour la mise en ligne

Le risque d'oublier le `noindex` est écarté : `lib/site-config.ts` centralise
le réglage. Tant que `NEXT_PUBLIC_SITE_INDEXABLE` ne vaut pas `"true"`, la
balise `robots` des pages **et** le fichier `robots.txt` interdisent tous deux
le référencement. Impossible d'avoir des consignes contradictoires.

👉 Le jour du lancement : définir `NEXT_PUBLIC_SITE_INDEXABLE=true` et
`NEXT_PUBLIC_SITE_URL` chez l'hébergeur. Rien d'autre à toucher.

---

## Ce qu'il faut obtenir avant de livrer

Ces points bloquent la mise en ligne, pas le développement : on peut tout coder en
attendant, avec des valeurs provisoires.

| Auprès de | Quoi                                                                     |
| --------- | ------------------------------------------------------------------------ |
| Inès      | Son adresse e-mail professionnelle (destinataire des demandes de rendez-vous) |
| Inès      | N° ADELI, SIRET, adresse professionnelle → mentions légales               |
| Inès      | Confirmation des droits d'usage des photos issues de la maquette         |
| Inès      | Liens Instagram et LinkedIn réels (aujourd'hui des liens vides)           |
| Joël      | Création du compte Resend + clé API dans `.env.local`                    |
| Joël      | Choix de l'hébergement (Vercel gratuit convient parfaitement)             |

Rappel : retirer `robots: { index: false }` de `app/layout.tsx` le jour de la mise en
ligne — sinon le site n'apparaîtra jamais dans Google.

---

## Avancement

1. ✅ Composant `Modal` accessible **(1.1)**
2. ✅ Formulaire, validation serveur, anti-spam **(1.2 → 1.5)**
3. ✅ Animations **(étape 2)**
4. ✅ Finitions **(étape 3)**
5. ⬜ Correctifs après relecture
6. ⬜ Branchement de l'envoi d'e-mail — **volontairement gardé pour la fin**
7. ⬜ Relecture `qa-securite` finale avant mise en ligne
