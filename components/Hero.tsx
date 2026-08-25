import { cta, hero } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Figure from "@/components/ui/Figure";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-10 py-10 sm:gap-12 sm:py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:pb-16 md:pt-20">
        <div className="min-w-0">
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

        <div className="relative mb-8 min-w-0 md:mb-0">
          <Figure
            src={hero.image.src}
            alt={hero.image.alt}
            caption={hero.image.caption}
            priority
            sizes="(min-width: 768px) 520px, 100vw"
            /* Hauteur fluide plutôt que deux paliers : la photo suit la
               largeur de l'écran sans jamais devenir une bande écrasée
               (petit mobile) ni un mur (tablette en portrait). */
            className="h-[clamp(240px,58vw,420px)] rounded-3xl"
          />
          {/* `max-w-[calc(100%-1rem)]` : la pastille chiffrée est posée en
              débord de la photo ; sur un écran étroit elle ne peut plus
              sortir de la colonne. */}
          <div className="absolute -bottom-[18px] -left-2 max-w-[calc(100%-1rem)] rounded-2xl border border-line bg-white px-[18px] py-[14px] shadow-card sm:-left-6">
            <p className="font-serif text-[26px] leading-tight text-forest">{hero.badge.value}</p>
            <p className="text-xs text-ink-muted">{hero.badge.label}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
