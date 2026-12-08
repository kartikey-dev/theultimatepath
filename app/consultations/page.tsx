import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConsultationFaq } from "@/components/consultations/consultation-faq";
import { SessionSteps } from "@/components/consultations/session-steps";
import { ArcanaEmblem } from "@/components/graphics/arcana-emblem";
import { CelestialOrbit } from "@/components/graphics/celestial-orbit";
import { ParallaxTarotBand } from "@/components/graphics/parallax-tarot-band";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { ConsultationEnquiryForm } from "@/components/shared/enquiry-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { TarotShowcaseSection } from "@/components/tarot/tarot-showcase";
import {
  ARCHANA_IN_SESSION,
  ARCHANA_READING_CARDS,
  CARD_BG_CELESTIAL_MOON,
  TAROT_CRYSTALS,
} from "@/lib/assets";
import { CONSULTATIONS_CONTENT } from "@/lib/content";
import {
  getPhoneCtaHref,
  getPhoneCtaLabel,
  isExternalPhoneCta,
  PHONE_CONTACTS,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Consultations — The Ultimate Path by Archana Mahajan",
  description:
    "Learn how personal online and offline tarot consultations work with Archana Mahajan at The Ultimate Path, FAQs, and how to enquire.",
  alternates: { canonical: "/consultations" },
  openGraph: {
    title: "Consultations — The Ultimate Path by Archana Mahajan",
    description:
      "Online & offline personal tarot consultation process, FAQs, and enquiry guidance.",
    url: "/consultations",
    images: ["/images/brand/og-the-ultimate-path.webp"],
  },
};

export default function ConsultationsPage() {
  return (
    <>
      <section className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container hero-editorial__grid">
          <div>
            <p className="eyebrow">{CONSULTATIONS_CONTENT.eyebrow}</p>
            <h1>{CONSULTATIONS_CONTENT.headline}</h1>
            <p className="hero-editorial__lead">
              {CONSULTATIONS_CONTENT.lead}
            </p>
            <div className="hero-editorial__actions">
              {PHONE_CONTACTS.map((phone, idx) => {
                const external = isExternalPhoneCta(phone);
                return (
                  <a
                    key={phone.id}
                    href={getPhoneCtaHref(phone)}
                    className={`btn ${idx === 0 ? "btn-primary" : "btn-secondary"}`}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {getPhoneCtaLabel(phone)}
                  </a>
                );
              })}
              <Link href="/connect" className="inline-link">
                All contact options <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="tarot-visual-showcase">
            <CelestialOrbit tone="paper" className="tarot-visual-showcase__orbit" />
            <figure className="portrait-frame tarot-visual-showcase__frame">
              <Image
                src={ARCHANA_READING_CARDS.src}
                alt={ARCHANA_READING_CARDS.alt}
                width={ARCHANA_READING_CARDS.width}
                height={ARCHANA_READING_CARDS.height}
                priority
                sizes="(max-width: 820px) 92vw, 440px"
              />
              <figcaption className="portrait-frame__caption">
                Archana Mahajan with tarot cards at her consultation desk
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="editorial-band editorial-band--ivory">
        <div className="container split-band">
          <SectionHeading
            eyebrow="Consultation Format"
            heading={CONSULTATIONS_CONTENT.formatHeading}
          />
          <article className="surface-card surface-card--aesthetic">
            <AestheticCardBackdrop backdrop={CARD_BG_CELESTIAL_MOON} />
            <div className="aesthetic-card__body">
              <div className="surface-card__top">
                <span className="surface-card__index">Online &amp; Offline</span>
                <ArcanaEmblem variant="star" />
              </div>
              <h3>Flexible consultation modes</h3>
              <p>{CONSULTATIONS_CONTENT.formatDescription}</p>
              <p className="surface-card__meta">
                <Link href="#enquiry" className="inline-link">
                  Request a consultation below <span aria-hidden="true">↓</span>
                </Link>
              </p>
            </div>
          </article>
        </div>
      </section>

      <TarotShowcaseSection />

      <section className="editorial-band">
        <div className="container">
          <div className="split-band session-intro-band">
            <SectionHeading
              eyebrow="Session flow"
              heading={CONSULTATIONS_CONTENT.stepsHeading}
            />
            <figure className="portrait-frame portrait-frame--compact">
              <Image
                src={ARCHANA_IN_SESSION.src}
                alt={ARCHANA_IN_SESSION.alt}
                width={ARCHANA_IN_SESSION.width}
                height={ARCHANA_IN_SESSION.height}
                loading="lazy"
                sizes="(max-width: 820px) 92vw, 420px"
              />
              <figcaption className="portrait-frame__caption">
                One-to-one tarot reading in progress
              </figcaption>
            </figure>
          </div>
          <SessionSteps steps={CONSULTATIONS_CONTENT.steps} />
        </div>
      </section>

      <section id="faq" className="editorial-band editorial-band--forest editorial-band--celestial">
        <CelestialOrbit tone="night" className="podcast-orbit" />
        <div className="container split-band">
          <SectionHeading
            eyebrow="FAQ"
            heading="Questions visitors often ask before booking."
          />
          <ConsultationFaq items={CONSULTATIONS_CONTENT.faqs} />
        </div>
      </section>

      <section id="enquiry" className="editorial-band editorial-band--ivory">
        <div className="container">
          <ConsultationEnquiryForm idPrefix="consultations-enquiry" />
        </div>
      </section>

      <ParallaxTarotBand
        eyebrow="Personal Reflection"
        heading="Bring the question on your mind—at your own pace."
        copy="Consultations are private, unhurried conversations with Archana Mahajan where your own judgment remains central."
        image={TAROT_CRYSTALS}
        ctaLabel="Enquire by phone or social"
        ctaHref="/connect"
      />

      <section className="editorial-band editorial-band--warm">
        <div className="container enquiry-banner">
          <div>
            <p className="eyebrow">Enquire directly</p>
            <h2>Ready to discuss a personal tarot reading?</h2>
            <p className="enquiry-banner__lead">
              Call Archana Mahajan directly or view her official Instagram and
              Facebook profiles on the Connect page.
            </p>
          </div>
          <div className="enquiry-banner__actions">
            <a
              href={getPhoneCtaHref(PHONE_CONTACTS[0])}
              className="btn btn-primary"
              target={isExternalPhoneCta(PHONE_CONTACTS[0]) ? "_blank" : undefined}
              rel={
                isExternalPhoneCta(PHONE_CONTACTS[0])
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {getPhoneCtaLabel(PHONE_CONTACTS[0])}
            </a>
            <Link href="/connect" className="btn btn-secondary">
              Go to Connect
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
