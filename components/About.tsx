import { approach } from "@/lib/content";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";

/** Section « Mon approche » : portrait d'Inès + texte de présentation. */
export default function About() {
  return (
    <section id="mon-approche" aria-labelledby="approach-title" className="scroll-anchor">
      <Container className="grid items-start gap-8 py-16 sm:gap-10 sm:py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <Reveal className="order-last md:order-first">
          <Figure
            src={approach.image.src}
            alt={approach.image.alt}
            caption={approach.image.caption}
            /* Photo du 01/09/2026 : visage au centre du cadre, le cadrage
               par défaut (centre) convient. L'ancienne photo, cadrée plus
               haut, demandait `object-[center_25%]`. */
            sizes="(min-width: 768px) 420px, 100vw"
            /* Hauteur fluide : voir le même choix dans `Hero`. */
            className="h-[clamp(280px,62vw,440px)] rounded-[20px]"
          />
        </Reveal>
        <Reveal delay={120}>
          <Eyebrow className="mb-[14px]">{approach.eyebrow}</Eyebrow>
          <h2
            id="approach-title"
            className="mb-4 font-serif text-[clamp(1.75rem,5vw,2.25rem)] leading-[1.15]"
          >
            {approach.title}
          </h2>
          {approach.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`text-base leading-[1.7] text-ink-soft text-pretty ${
                i === approach.paragraphs.length - 1 ? "mb-6" : "mb-[14px]"
              }`}
            >
              {p}
            </p>
          ))}
          <ul className="flex flex-wrap gap-[10px]" aria-label="Spécialités">
            {approach.tags.map((t) => (
              <li key={t} className="rounded-full border border-line-strong px-[14px] py-2 text-[13px]">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
