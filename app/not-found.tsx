import Link from "next/link";
import Container from "@/components/ui/Container";

/** Page affichée pour une adresse inexistante, aux couleurs du site. */
export default function NotFound() {
  return (
    /* `svh` : hauteur d'écran barres du navigateur comprises, pour que le
       bloc reste centré sans jamais dépasser sur mobile. */
    <main id="contenu" className="flex min-h-[70svh] items-center py-16">
      <Container className="text-center">
        <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-forest">
          Erreur 404
        </p>
        <h1 className="mb-4 font-serif text-[clamp(1.875rem,6vw,2.75rem)]">
          Cette page n&apos;existe pas.
        </h1>
        <p className="mx-auto mb-8 max-w-[46ch] text-base leading-[1.7] text-ink-soft">
          Le lien est peut-être erroné, ou la page a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-forest px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-forest-hover hover:text-white"
        >
          Retour à l&apos;accueil
        </Link>
      </Container>
    </main>
  );
}
