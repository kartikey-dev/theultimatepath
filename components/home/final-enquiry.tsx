import Image from "next/image";
import Link from "next/link";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { CARD_BG_CARINA_CLIFFS, POSTER_REFERENCE } from "@/lib/assets";
import {
  getPhoneCtaHref,
  getPhoneCtaLabel,
  isExternalPhoneCta,
  PHONE_CONTACTS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function FinalEnquirySection() {
  return (
    <section className="editorial-band editorial-band--warm">
      <div className="container enquiry-banner enquiry-banner--with-poster">
        <figure className="brand-poster-card surface-card--aesthetic">
          <AestheticCardBackdrop backdrop={CARD_BG_CARINA_CLIFFS} />
          <div className="aesthetic-card__body brand-poster-card__body">
            <Image
              src={POSTER_REFERENCE.src}
              alt={POSTER_REFERENCE.alt}
              width={POSTER_REFERENCE.width}
              height={POSTER_REFERENCE.height}
              loading="lazy"
              sizes="(max-width: 720px) 88vw, 320px"
            />
            <figcaption className="brand-poster-card__caption">
              The Ultimate Path · Archana Mahajan
            </figcaption>
          </div>
        </figure>

        <div className="enquiry-banner__body">
          <p className="eyebrow">Start a Conversation</p>
          <h2>Ready to enquire about a personal reading?</h2>
          <p className="enquiry-banner__lead">
            Reach Archana Mahajan directly at{" "}
            <a href={getPhoneCtaHref(PHONE_CONTACTS[0])} className="inline-link" target="_blank" rel="noopener noreferrer">
              {PHONE_CONTACTS[0].display}
            </a>{" "}
            or{" "}
            <a href={PHONE_CONTACTS[1].href} className="inline-link">
              {PHONE_CONTACTS[1].display}
            </a>
            , email{" "}
            <a href={SITE_CONFIG.emailHref} className="inline-link">
              {SITE_CONFIG.publicEmail}
            </a>
            , or connect through her official Instagram or Facebook profiles.{" "}
            {SITE_CONFIG.locationSummary}.
          </p>
          <div className="enquiry-banner__actions">
            {PHONE_CONTACTS.map((phone) => {
              const external = isExternalPhoneCta(phone);
              return (
                <a
                  key={phone.id}
                  href={getPhoneCtaHref(phone)}
                  className="btn btn-primary"
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {getPhoneCtaLabel(phone)}
                </a>
              );
            })}
            <Link href="/connect#enquiry-form" className="btn btn-secondary">
              Consultation enquiry form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
