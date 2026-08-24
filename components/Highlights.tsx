import { highlights } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

/** Bandeau des 3 arguments clés, séparés par un filet de 1px. */
export default function Highlights() {
  return (
    <section aria-label="Points clés">
      <div className="mx-auto max-w-[1080px]">
        <ul className="grid gap-px border-y border-line bg-line md:grid-cols-3">
          {highlights.map((item, i) => (
            <li key={item.title} className="bg-sand px-6 py-6">
              <Reveal delay={i * 90}>
                <p className="text-[14px] font-bold">{item.title}</p>
                <p className="mt-1 text-[13px] leading-[1.6] text-ink-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
