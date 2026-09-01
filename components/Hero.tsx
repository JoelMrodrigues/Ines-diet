import { cta, hero } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

/**
 * Hero en une seule colonne de texte. La photo d'aliments qui occupait la
 * colonne de droite a été retirée à la demande d'Inès (01/09/2026) ; le
 * badge « 100 % » qui la chevauchait est parti avec elle, et son message
 * vit désormais dans la ligne de note sous les boutons.
 */
export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="py-10 sm:py-12 md:pb-16 md:pt-20">
        {/* `max-w-[46rem]` : sans photo à côté, le texte disposerait de toute
            la largeur du conteneur (1080 px) — un titre sur une seule ligne
            immense et un chapô illisible. On borne la colonne comme quand la
            photo était là, alignée à gauche comme le reste du site. */}
        <div className="min-w-0 max-w-[46rem]">
          <Eyebrow className="mb-5">{hero.eyebrow}</Eyebrow>
          {/* Titre « fluide » : `clamp(mini, souple, maxi)` fait grandir la
              taille en continu avec la largeur de l'écran, au lieu de sauter
              d'un palier à l'autre. Plus aucune largeur d'écran ne tombe
              dans un entre-deux où le titre est trop gros pour sa colonne. */}
          <h1
            id="hero-title"
            className="mb-5 font-serif text-[clamp(2.125rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.01em] text-pretty"
          >
            {hero.title.before}
            <em>{hero.title.em}</em>
            {hero.title.after}
          </h1>
          <p className="mb-8 max-w-[44ch] text-[17px] leading-[1.65] text-ink-soft text-pretty">
            {hero.text}
          </p>
          {/* Sur les petits téléphones (< 400 px) les deux boutons prennent
              toute la largeur et s'empilent : c'est plus lisible et plus
              facile à viser au doigt que deux boutons serrés côte à côte. */}
          <div className="mb-[18px] flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
            <BookingButton className="w-full min-[400px]:w-auto">
              {cta.bookHero.label}
            </BookingButton>
            <BookingButton
              variant="profile"
              style="secondary"
              className="w-full min-[400px]:w-auto"
            >
              {cta.profile.label}
            </BookingButton>
          </div>
          <p className="text-[13px] text-ink-muted">{hero.note}</p>
        </div>
      </Container>
    </section>
  );
}
