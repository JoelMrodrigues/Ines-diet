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
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <div className="relative mx-auto max-w-[1080px] overflow-hidden bg-forest">
        {background && (
          <Image
            src={background}
            alt={contact.image.alt}
            fill
            sizes="(min-width: 1080px) 1080px, 100vw"
            className="object-cover"
          />
        )}

        <Reveal className="relative flex justify-center px-6 py-14 md:px-11 md:py-[70px]">
          <div className="w-full max-w-[640px] rounded-3xl bg-cream px-6 py-9 text-center md:px-11">
            <h2 id="contact-title" className="mb-3 font-serif text-[28px] md:text-[34px]">
              {contact.title}
            </h2>
            <p className="mb-[26px] text-[15.5px] leading-[1.6] text-ink-soft">{contact.text}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <BookingButton>{cta.book.label}</BookingButton>
              <BookingButton variant="profile" style="secondary">
                {cta.profile.label}
              </BookingButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
