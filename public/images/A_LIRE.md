# Images du site

Les photos de la maquette ont été extraites du fichier
`Maquette Ines Diet - Cabinet doux.html`, où elles étaient encodées dans le document.

| Fichier                             | Où sur le site                          | Sujet                                 |
| ----------------------------------- | --------------------------------------- | ------------------------------------- |
| `hero-aliments.png`                 | **Plus utilisée** (retirée du hero le 01/09/2026, conservée au cas où) | Plateau d'aliments (saumon, légumes…) |
| `portrait-ines.jpg`                 | Mon approche                            | Portrait d'Inès (photo du 01/09/2026, sur fond d'arbre) |
| `expertise-perte-de-poids.png`      | Expertise, carte 1                      | Tacos                                 |
| `expertise-gain-musculaire.png`     | Expertise, carte 2                      | Œufs au plat + jus d'orange           |
| `expertise-maladie-coeliaque.png`   | Expertise, carte 3                      | Bagels                                |
| `expertise-nutrition-sportive.png`  | Expertise, carte 4                      | Sportive aux anneaux                  |
| `service-consultation-initiale.png` | Mes services, carte 1                   | Main qui écrit sur un bloc            |
| `service-support-illimite.png`      | Mes services, carte 2                   | Smartphone en main                    |
| `service-consultation-suivi.png`    | Mes services, carte 3                   | Calendrier                            |
| `cta-fond.png`                      | Bloc « Prête à démarrer votre suivi ? » | Bol et chou kale (fond)               |

## Remplacer ou ajouter une photo

1. Déposer le fichier dans ce dossier.
2. Ouvrir `lib/content.ts` et corriger le champ `src` correspondant
   (par exemple `src: "/images/mon-fichier.jpg"`).

Si un `src` vaut `null`, le site affiche un encart d'attente discret à la place :
rien ne casse tant que la photo n'est pas fournie.

⚠️ Une **capture d'écran d'une section du site** ne convient pas : elle contient les
textes, les boutons et la barre de navigation, qui se retrouveraient imprimés dans
l'image. Il faut le fichier de la photo seule.

## Avant la mise en ligne

- **Vérifier les droits d'utilisation** de chaque photo (hors portrait d'Inès) :
  ces visuels viennent de la maquette et doivent être couverts par une licence
  ou remplacés par des photos libres de droits (Unsplash, Pexels).
- Les fichiers PNG sont lourds (jusqu'à 736 Ko). Les reconvertir en JPEG ou WebP
  allégerait nettement le site — Next.js optimise déjà à l'affichage, mais le
  fichier source reste dans le dépôt.
