import { testimonials } from "@/lib/content";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section aria-label="Témoignages de patients">
      <Container className="grid gap-8 pb-14 md:grid-cols-2 md:gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.author} delay={i * 120}>
            <figure className="border-l-2 border-sage pl-[22px]">
              <blockquote className="mb-[14px] font-serif text-[20px] italic leading-[1.5] md:text-[22px]">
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
