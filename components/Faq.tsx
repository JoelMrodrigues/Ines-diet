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
 *
 * Ne sert plus que sur la page `/faq`, dont il est le contenu principal :
 * son titre est donc un `<h1>`, et non un `<h2>` de section. Ni `id` ni
 * `scroll-anchor` — plus aucun lien ne vise une ancre `#faq`.
 */
export default function Faq() {
  return (
    <section aria-labelledby="faq-title">
      <div className="section-block my-6 rounded-block border border-line bg-sand">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <h1
              id="faq-title"
              className="mb-2 text-center font-serif text-[clamp(1.75rem,5vw,2.25rem)]"
            >
              {faq.title}
            </h1>
            <p className="mx-auto mb-8 max-w-[52ch] text-center text-[15.5px] text-ink-soft">
              {faq.subtitle}
            </p>
          </Reveal>

          <div className="mx-auto max-w-[760px] space-y-3">
            {faq.items.map((item, i) => (
              <Reveal key={item.question} delay={i * 60}>
                {/* Survol : le contour verdit et la carte prend une ombre —
                    sans quoi rien n'indiquait que la ligne est cliquable. */}
                <details className="group rounded-2xl border border-line bg-cream px-4 py-4 transition-[border-color,box-shadow] duration-200 open:border-line-button hover:border-forest/40 hover:shadow-[0_6px_16px_-10px_rgba(63,92,58,0.7)] sm:px-5">
                  {/* Trois règles pour masquer le triangle par défaut : Safari
                      ancien n'obéit qu'à la dernière. */}
                  {/* `items-start` plutôt que `items-center` : quand la question
                      passe sur deux ou trois lignes sur mobile, le chevron
                      reste aligné sur la première ligne au lieu de flotter au
                      milieu du bloc. */}
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[15.5px] font-semibold transition-colors marker:content-none group-hover:text-forest sm:gap-4 sm:text-[16px] [&::-webkit-details-marker]:hidden">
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
                      className="mt-[5px] shrink-0 text-forest transition-transform duration-200 group-open:rotate-180"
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
