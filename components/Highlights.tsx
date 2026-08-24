import { highlights } from "@/lib/content";

/** Bandeau des 4 arguments clés, séparés par un filet de 1px. */
export default function Highlights() {
  return (
    <section aria-label="Points clés">
      <div className="mx-auto max-w-[1080px]">
        <ul className="grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-4">
          {highlights.map((item) => (
            <li key={item.title} className="bg-sand px-6 py-[22px]">
              <p className="text-[13.5px] font-bold">{item.title}</p>
              <p className="mt-1 text-[12.5px] text-ink-muted">{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
