import { ImageResponse } from "next/og";

/**
 * Icône affichée quand le site est ajouté à l'écran d'accueil sur iPhone.
 * iOS n'accepte pas le SVG : Next.js génère ce PNG au moment du build.
 */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#3f5c3a",
          color: "#fdfbf7",
          fontSize: 96,
          fontFamily: "serif",
        }}
      >
        IB
      </div>
    ),
    size,
  );
}
