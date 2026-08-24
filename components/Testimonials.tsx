import { testimonials } from "@/lib/content";
import Container from "@/components/ui/Container";

export default function Testimonials() {
  return (
    <section id="avis" aria-label="Témoignages de patients" className="scroll-mt-6">
      <Container className="grid gap-8 py-14 md:grid-cols-2 md:gap-6">
        {testimonials.map((t) => (
          <figure key={t.author} className="border-l-2 border-sage pl-[22px]">
            <blockquote className="mb-[14px] font-serif text-[20px] italic leading-[1.5] md:text-[22px]">
              {t.quote}
            </blockquote>
            <figcaption className="text-[13px] text-ink-muted">{t.author}</figcaption>
          </figure>
        ))}
      </Container>
    </section>
  );
}
