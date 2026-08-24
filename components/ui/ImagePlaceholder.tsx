/**
 * Zone hachurée temporaire, à remplacer par une vraie photo (next/image)
 * dès que les visuels d'Inès seront disponibles.
 */
export default function ImagePlaceholder({
  caption,
  className = "",
  align = "center",
}: {
  caption: string;
  className?: string;
  align?: "center" | "start";
}) {
  return (
    <div
      role="img"
      aria-label={`Emplacement image : ${caption}`}
      className={`placeholder-stripes flex items-end p-4 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <span className="font-mono text-[11px] text-black/40">{caption}</span>
    </div>
  );
}
