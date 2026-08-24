import { services } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Figure from "@/components/ui/Figure";
import Reveal from "@/components/ui/Reveal";

/** Section « Mes services » : 3 cartes avec photo, durée, tarif et bouton. */
export default function Services() {
  return (
    <section id="services" aria-labelledby="tarifs" className="scroll-mt-24">
      <Container className="py-14">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4">
            {/* `tarifs` : le lien « Tarifs » du menu mène ici, les prix étant sur les cartes */}
            <h2 id="tarifs" className="scroll-mt-24 font-serif text-[30px] md:text-4xl">
              {services.title}
            </h2>
            <Button href={services.browse.href} variant="secondary" size="sm">
              {services.browse.label}
            </Button>
          </div>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-3">
          {services.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 100}>
                <div className="flex h-full flex-col rounded-[20px] border border-line bg-white p-[18px] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card">
                  <Figure
                    src={item.image.src}
                    alt={item.image.alt}
                    caption={item.image.caption}
                    sizes="(min-width: 768px) 320px, 100vw"
                    className="h-[200px] rounded-[14px]"
                  />
                  <h3 className="mb-2 mt-[18px] text-lg font-bold">{item.title}</h3>
                  <p className="mb-[18px] text-sm leading-[1.6] text-ink-muted">{item.text}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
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
    </section>
  );
}
