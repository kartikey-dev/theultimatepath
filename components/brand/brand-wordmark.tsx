import Image from "next/image";
import { OFFICIAL_LOGO } from "@/lib/assets";

interface BrandWordmarkProps {
  compact?: boolean;
  inverted?: boolean;
}

export function BrandWordmark({
  compact = false,
  inverted = false,
}: BrandWordmarkProps) {
  return (
    <span
      className={`brand-wordmark${compact ? " brand-wordmark--compact" : ""}${inverted ? " brand-wordmark--inverted" : ""
        }`}
    >
      <span className="brand-wordmark__logo-wrap">
        <Image
          src={OFFICIAL_LOGO.src}
          alt={OFFICIAL_LOGO.alt}
          width={OFFICIAL_LOGO.width}
          height={OFFICIAL_LOGO.height}
          className="brand-wordmark__logo"
          sizes="(max-width: 620px) 84px, 120px"
          priority
          quality={100}
        />
      </span>
    </span>
  );
}
