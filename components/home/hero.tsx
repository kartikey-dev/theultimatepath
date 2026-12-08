import Image from "next/image";
import Link from "next/link";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import {
  ARCHANA_MAROON_PORTRAIT,
  HERO_SACRED_LOTUS_BG,
  LOTUS_SACRED_GEOMETRY,
  OFFICIAL_LOGO,
} from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = HOME_CONTENT;

  return (
    <section className="hero-editorial hero-editorial--lotus">
      <div className="hero-editorial__bg" aria-hidden="true">
        <Image
          src={HERO_SACRED_LOTUS_BG.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-editorial__bg-img"
        />
        <div className="hero-editorial__bg-scrim" />
      </div>

      <div className="container hero-editorial__grid">
        <div className="hero-editorial__copy">
          <div className="hero-brand-lockup">
            <p className="eyebrow">{hero.eyebrow}</p>
          </div>
          <h1>{hero.headline}</h1>
          <p className="hero-editorial__services">{hero.servicesLine}</p>
          <p className="hero-editorial__lead">&ldquo;{hero.lead}&rdquo;</p>
          <div className="hero-editorial__actions">
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </Link>
          </div>
          <p className="hero-editorial__footnote">{hero.footnote}</p>
        </div>

        <div className="hero-stage-editorial hero-stage-editorial--lotus">
          <CelestialOrbit tone="night" className="hero-stage-editorial__orbit" />

          <div className="hero-lotus-halo" aria-hidden="true">
            <Image
              src={LOTUS_SACRED_GEOMETRY.src}
              alt=""
              width={LOTUS_SACRED_GEOMETRY.width}
              height={LOTUS_SACRED_GEOMETRY.height}
              sizes="(max-width: 820px) 60vw, 380px"
            />
          </div>

          <figure className="portrait-frame hero-editorial__media">
            <span className="portrait-frame__arcana" aria-hidden="true">
              <span>THE ULTIMATE PATH</span>
              <span>✦</span>
            </span>
            <Image
              src={ARCHANA_MAROON_PORTRAIT.src}
              alt={ARCHANA_MAROON_PORTRAIT.alt}
              width={ARCHANA_MAROON_PORTRAIT.width}
              height={ARCHANA_MAROON_PORTRAIT.height}
              priority
              sizes="(max-width: 820px) 84vw, 380px"
            />
            <figcaption className="portrait-frame__caption">
              Archana Mahajan · The Ultimate Path
            </figcaption>
          </figure>

          <div className="hero-floating-logo">
            <Image
              src={OFFICIAL_LOGO.src}
              alt={OFFICIAL_LOGO.alt}
              width={OFFICIAL_LOGO.width}
              height={OFFICIAL_LOGO.height}
              className="hero-floating-logo__img"
              sizes="96px"
              priority
              quality={100}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
