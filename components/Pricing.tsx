import { pricing } from "@/lib/content";
import Container from "@/components/ui/Container";

export default function Pricing() {
  return (
    <section id="tarifs" aria-labelledby="pricing-title" className="scroll-mt-6">
      <div className="mx-auto max-w-[1080px] bg-sand-deep">
        <Container className="py-14">
          <h2 id="pricing-title" className="mb-[22px] font-serif text-[30px] md:text-[34px]">
            {pricing.title}
          </h2>
          <ul className="grid gap-[22px] md:grid-cols-3">
            {pricing.items.map((item) => (
              <li
                key={item.name}
                className={`rounded-[18px] p-[26px] ${
                  item.featured ? "bg-forest text-white" : "border border-line bg-white"
                }`}
              >
                <p className={`text-sm ${item.featured ? "opacity-75" : "text-ink-muted"}`}>
                  {item.name}
                </p>
                <p className="mb-3 mt-2 font-serif text-[40px] leading-tight">{item.price}</p>
                <p className={`text-sm leading-[1.6] ${item.featured ? "opacity-85" : "text-ink-soft"}`}>
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
