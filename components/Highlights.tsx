import { highlights } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

/** Bandeau des 3 arguments clés, séparés par un filet de 1px. */
export default function Highlights() {
  return (
    <section aria-label="Points clés">
      {/* Pas de `my-6` : le bandeau reste adossé au hero juste au-dessus. */}
      <div className="section-block">
        {/* Trois colonnes dès 640 px : à cette largeur les trois arguments
            tiennent côte à côte, et l'empilement mobile ne dure donc que le
            temps nécessaire.
            `overflow-hidden` : sans lui, les trois blocs sable — rectangulaires
            — repasseraient par-dessus les coins arrondis du bandeau. */}
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
          {highlights.map((item, i) => (
            <li key={item.title} className="bg-sand px-5 py-5 sm:px-6 sm:py-6">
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
