import { services } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Container from "@/components/ui/Container";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";

/** Section « Mes services » : 3 cartes avec photo, durée, tarif et bouton. */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-anchor">
      {/* Bandeau sable soutenu : la section se détache du vert pâle de
          « Expertise » juste au-dessus et du fond crème juste en dessous, et
          les cartes blanches y ressortent davantage.
          `border-b` seulement : le haut est déjà fermé par le filet du bas
          de la section précédente — deux bordures collées feraient un trait
          deux fois plus épais. */}
      <div className="mx-auto max-w-[1080px] border-b border-line bg-sand-deep">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <h2
              id="services-title"
              className="mb-7 font-serif text-[clamp(1.75rem,5vw,2.25rem)]"
            >
              {services.title}
            </h2>
          </Reveal>

          {/* Trois colonnes seulement à partir de 1024 px. À 768 px, les cartes
              tombaient à ~210 px de large : titre sur trois lignes, tarif collé
              à la durée et bouton illisible. Deux colonnes dès 640 px, trois
              quand il y a vraiment la place. */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, i) => (
              <li key={item.title}>
                {/* `h-full` doit être porté par `Reveal` : c'est lui l'enfant direct
                    du <li> étiré par la grille. Sans cela, les cartes d'une même
                    ligne n'ont plus la même hauteur. */}
                <Reveal delay={i * 100} className="h-full">
                  <div className="flex h-full flex-col rounded-[20px] border border-line bg-white p-[18px] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card">
                    <Figure
                      src={item.image.src}
                      alt={item.image.alt}
                      caption={item.image.caption}
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
                      className="h-[180px] rounded-[14px] sm:h-[200px]"
                    />
                    <h3 className="mb-2 mt-[18px] text-lg font-bold">{item.title}</h3>
                    <p className="mb-[18px] text-sm leading-[1.6] text-ink-muted">{item.text}</p>
                    {/* `flex-wrap` : si la durée est longue, le tarif passe à la
                        ligne au lieu de se chevaucher avec elle. */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line pt-4">
                      <span className="text-[13.5px] text-ink-muted">{item.meta}</span>
                      <span className="font-serif text-[26px] leading-none">{item.price}</span>
                    </div>
                    {/* `whitespace-normal` : les libellés longs passent à la ligne
                        au lieu de déborder de la carte sur les écrans étroits. */}
                    <BookingButton className="mt-[14px] w-full whitespace-normal px-4! text-[14.5px]">
                      {item.action.label}
                    </BookingButton>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
