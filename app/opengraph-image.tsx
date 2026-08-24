import { ImageResponse } from "next/og";

/**
 * Vignette affichée quand un lien vers le site est partagé sur Instagram,
 * WhatsApp, LinkedIn ou Facebook. Sans elle, le lien apparaît comme un
 * rectangle vide.
 *
 * Générée au build par Next.js, aux dimensions attendues par les réseaux.
 */
export const alt = "Inès Basrour — Diététicienne-Nutritionniste en téléconsultation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#fdfbf7",
          padding: "80px 90px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#3f5c3a",
            fontFamily: "sans-serif",
          }}
        >
          Diététicienne — Nutritionniste
        </div>

        <div
          style={{
            fontSize: 76,
            lineHeight: 1.1,
            color: "#232520",
            marginTop: 28,
            maxWidth: 900,
          }}
        >
          Retrouver une alimentation qui vous fait du bien, durablement.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 44,
            fontSize: 30,
            color: "#5c5f57",
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#7d9773",
              marginRight: 16,
            }}
          />
          Inès Basrour · Téléconsultation, partout en France
        </div>
      </div>
    ),
    size,
  );
}
