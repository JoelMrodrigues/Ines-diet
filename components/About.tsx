import { about } from "@/lib/content";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function About() {
  return (
    <section id="a-propos" aria-labelledby="about-title" className="scroll-mt-6">
      <Container className="grid items-start gap-10 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <ImagePlaceholder
          caption={about.imageCaption}
          align="start"
          className="order-last h-[240px] rounded-[20px] sm:h-[300px] md:order-first"
        />
        <div>
          <Eyebrow className="mb-[14px]">{about.eyebrow}</Eyebrow>
          <h2 id="about-title" className="mb-4 font-serif text-[32px] leading-[1.15] md:text-4xl">
            {about.title}
          </h2>
          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`text-base leading-[1.7] text-ink-soft text-pretty ${
                i === about.paragraphs.length - 1 ? "mb-6" : "mb-[14px]"
              }`}
            >
              {p}
            </p>
          ))}
          <ul className="flex flex-wrap gap-[10px]" aria-label="Diplômes et affiliations">
            {about.credentials.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line-strong px-[14px] py-2 text-[13px]"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
