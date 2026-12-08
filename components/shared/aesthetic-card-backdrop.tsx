import Image from "next/image";
import type { SiteAsset } from "@/lib/assets";

interface AestheticCardBackdropProps {
  backdrop: SiteAsset;
  className?: string;
}

export function AestheticCardBackdrop({
  backdrop,
  className = "",
}: AestheticCardBackdropProps) {
  return (
    <>
      <Image
        src={backdrop.src}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 720px) 92vw, 380px"
        className={`aesthetic-card__bg ${className}`.trim()}
        aria-hidden="true"
      />
      <div className="aesthetic-card__scrim" aria-hidden="true" />
    </>
  );
}
