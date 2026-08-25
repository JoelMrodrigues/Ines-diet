import Image from "next/image";
import { contact, cta } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Reveal from "@/components/ui/Reveal";

/**
 * Bloc d'appel à l'action : carte claire posée sur une photo de fond.
 * Tant que la photo n'est pas fournie, le fond reste vert uni.
 */
export default function Cta() {
  const background = contact.image.src;

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-anchor">
      {/* `contact-band` (globals.css) donne au bloc la hauteur d'écran restante,
          et `items-center` centre la carte dedans. */}
      <div className="contact-band section-block relative my-6 flex items-center overflow-hidden rounded-block bg-forest">
        {background && (
          <Image
            src={background}
            alt={contact.image.alt}
            fill
            sizes="(min-width: 1080px) 1080px, 100vw"
            className="object-cover"
          />
        )}

        <Reveal className="relative flex w-full justify-center px-4 py-12 sm:px-6 sm:py-14 md:px-11 md:py-[70px]">
          <div className="w-full max-w-[640px] rounded-3xl bg-cream px-5 py-8 text-center sm:px-6 sm:py-9 md:px-11">
            <h2
              id="contact-title"
              className="mb-3 font-serif text-[clamp(1.625rem,4.8vw,2.125rem)]"
            >
              {contact.title}
            </h2>
            <p className="mb-[26px] text-[15.5px] leading-[1.6] text-ink-soft">{contact.text}</p>
            {/* Boutons empilés en pleine largeur sur les petits téléphones,
                côte à côte dès qu'il y a la place — même règle que le hero. */}
            <div className="flex flex-col justify-center gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
              <BookingButton className="w-full min-[400px]:w-auto">{cta.book.label}</BookingButton>
              <BookingButton
                variant="profile"
                style="secondary"
                className="w-full min-[400px]:w-auto"
              >
                {cta.profile.label}
              </BookingButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
