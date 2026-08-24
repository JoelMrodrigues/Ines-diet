import { testimonials } from "@/lib/content";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section aria-label="Témoignages de patients">
      {/* Padding haut *et* bas : les témoignages formaient auparavant la queue
          de la section « Mes services ». Maintenant qu'ils sont sur leur
          propre fond crème, ils ont besoin de respirer des deux côtés. */}
      <Container className="grid gap-8 py-16 sm:py-20 md:grid-cols-2 md:gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.author} delay={i * 120}>
            <figure className="border-l-2 border-sage pl-4 sm:pl-[22px]">
              <blockquote className="mb-[14px] font-serif text-[clamp(1.125rem,3.6vw,1.375rem)] italic leading-[1.5]">
                {t.quote}
              </blockquote>
              <figcaption className="text-[13px] text-ink-muted">{t.author}</figcaption>
            </figure>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
