import { faq } from "@/lib/content";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

/**
 * Questions fréquentes, en accordéon.
 *
 * Bâti sur les balises natives `<details>` / `<summary>` : le pliage est
 * assuré par le navigateur, sans une ligne de JavaScript, et l'accessibilité
 * clavier fonctionne d'office. Le contenu reste lisible par Google même
 * replié.
 */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1080px] bg-sand">
        <Container className="py-14">
          <Reveal>
            <h2 id="faq-title" className="mb-2 text-center font-serif text-[30px] md:text-4xl">
              {faq.title}
            </h2>
            <p className="mx-auto mb-8 max-w-[52ch] text-center text-[15.5px] text-ink-soft">
              {faq.subtitle}
            </p>
          </Reveal>

          <div className="mx-auto max-w-[760px] space-y-3">
            {faq.items.map((item, i) => (
              <Reveal key={item.question} delay={i * 60}>
                <details className="group rounded-2xl border border-line bg-cream px-5 py-4 transition-colors open:border-line-button">
                  {/* Trois règles pour masquer le triangle par défaut : Safari
                      ancien n'obéit qu'à la dernière. */}
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold marker:content-none [&::-webkit-details-marker]:hidden">
                    {item.question}
                    {/* Chevron qui pivote à l'ouverture */}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="shrink-0 text-forest transition-transform duration-200 group-open:rotate-180"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">{item.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
