import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { HOME_CONTENT } from "@/lib/content";

export function QuietGuidanceSection() {
  const { quietGuidance } = HOME_CONTENT;

  return (
    <section className="editorial-band editorial-band--forest editorial-band--celestial quiet-guidance-band">
      <CelestialOrbit tone="night" className="podcast-orbit" />
      <div className="container quiet-guidance__inner">
        <p className="eyebrow">{quietGuidance.eyebrow}</p>
        <blockquote className="quiet-guidance__quote">
          &ldquo;{quietGuidance.quote}&rdquo;
        </blockquote>
        <p className="quiet-guidance__brand">{quietGuidance.brand}</p>
        <p className="quiet-guidance__tagline">{quietGuidance.tagline}</p>
      </div>
    </section>
  );
}
