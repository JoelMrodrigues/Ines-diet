import { services } from "@/lib/content";
import Container from "@/components/ui/Container";

export default function Services() {
  return (
    <section id="consultations" aria-labelledby="services-title" className="scroll-mt-6">
      <Container className="pb-14 pt-2">
        <h2 id="services-title" className="mb-2 font-serif text-[30px] md:text-[34px]">
          {services.title}
        </h2>
        <p className="mb-7 text-[15px] text-ink-muted">{services.subtitle}</p>
        <ul className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((item) => (
            <li key={item.title} className="rounded-[18px] border border-line bg-white p-6">
              {/* Pastille : emplacement d'une future icône */}
              <span aria-hidden="true" className="mb-[18px] block h-[34px] w-[34px] rounded-full bg-sage-soft" />
              <h3 className="mb-2 text-base font-bold">{item.title}</h3>
              <p className="text-sm leading-[1.6] text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
