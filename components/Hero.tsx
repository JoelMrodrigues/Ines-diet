import { cta, hero } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Figure from "@/components/ui/Figure";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:pb-16 md:pt-20">
        <div>
          <Eyebrow className="mb-5">{hero.eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="mb-5 font-serif text-[40px] leading-[1.06] tracking-[-0.01em] text-pretty sm:text-[48px] md:text-[56px]"
          >
            {hero.title.before}
            <em>{hero.title.em}</em>
            {hero.title.after}
          </h1>
          <p className="mb-8 max-w-[44ch] text-[17px] leading-[1.65] text-ink-soft text-pretty">
            {hero.text}
          </p>
          <div className="mb-[18px] flex flex-wrap gap-3">
            <BookingButton>{cta.bookHero.label}</BookingButton>
            <BookingButton variant="profile" style="secondary">
              {cta.profile.label}
            </BookingButton>
          </div>
          <p className="text-[13px] text-ink-muted">{hero.note}</p>
        </div>

        <div className="relative mb-8 md:mb-0">
          <Figure
            src={hero.image.src}
            alt={hero.image.alt}
            caption={hero.image.caption}
            priority
            sizes="(min-width: 768px) 520px, 100vw"
            className="h-[300px] rounded-3xl sm:h-[420px]"
          />
          <div className="absolute -bottom-[18px] -left-2 rounded-2xl border border-line bg-white px-[18px] py-[14px] shadow-card sm:-left-6">
            <p className="font-serif text-[26px] leading-tight text-forest">{hero.badge.value}</p>
            <p className="text-xs text-ink-muted">{hero.badge.label}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
