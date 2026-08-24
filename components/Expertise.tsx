import { expertise } from "@/lib/content";
import Container from "@/components/ui/Container";
import Figure from "@/components/ui/Figure";

const tones: Record<(typeof expertise.items)[number]["tone"], string> = {
  cream: "bg-card-cream",
  green: "bg-card-green",
  yellow: "bg-card-yellow",
  pink: "bg-card-pink",
};

/** Section « Expertise Nutrition » : 4 cartes colorées avec photo. */
export default function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="scroll-mt-6">
      <div className="mx-auto max-w-[1080px] bg-mint">
        <Container className="py-14 text-center">
          <h2 id="expertise-title" className="mb-2 font-serif text-[32px] md:text-[40px]">
            {expertise.title}
          </h2>
          <p className="mx-auto mb-8 max-w-[52ch] text-[15.5px] text-ink-soft">
            {expertise.subtitle}
          </p>
          <ul className="grid gap-[18px] text-left sm:grid-cols-2 lg:grid-cols-4">
            {expertise.items.map((item) => (
              <li key={item.title} className={`rounded-[18px] p-4 ${tones[item.tone]}`}>
                <Figure
                  src={item.image.src}
                  alt={item.image.alt}
                  caption={item.image.caption}
                  sizes="(min-width: 1024px) 230px, (min-width: 640px) 45vw, 100vw"
                  className="h-[150px] rounded-xl"
                />
                <h3 className="mb-2 mt-4 text-base font-bold">{item.title}</h3>
                <p className="text-sm leading-[1.6] text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
