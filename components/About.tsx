import { approach } from "@/lib/content";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";

/** Section « Mon approche » : portrait d'Inès + texte de présentation. */
export default function About() {
  return (
    <section id="mon-approche" aria-labelledby="approach-title" className="scroll-mt-24">
      <Container className="grid items-start gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <Reveal className="order-last md:order-first">
          <Figure
            src={approach.image.src}
            alt={approach.image.alt}
            caption={approach.image.caption}
            objectPosition="object-[center_25%]"
            sizes="(min-width: 768px) 420px, 100vw"
            className="h-[360px] rounded-[20px] sm:h-[440px]"
          />
        </Reveal>
        <Reveal delay={120}>
          <Eyebrow className="mb-[14px]">{approach.eyebrow}</Eyebrow>
          <h2 id="approach-title" className="mb-4 font-serif text-[32px] leading-[1.15] md:text-4xl">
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
