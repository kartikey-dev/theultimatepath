import type { Metadata } from "next";
import Link from "next/link";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { CARD_BG_AMETHYST_CLUSTER } from "@/lib/assets";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Notice (Pending Client Approval) — The Ultimate Path",
  description:
    "Interim privacy notice for The Ultimate Path by Archana Mahajan while the final client-supplied privacy policy is pending.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="editorial-band">
      <div className="container page-intro prose-column">
        <p className="eyebrow">Privacy · Pending Client Approval</p>
        <h1>Privacy notice</h1>
        <div className="surface-card surface-card--aesthetic pending-notice-banner">
          <AestheticCardBackdrop backdrop={CARD_BG_AMETHYST_CLUSTER} />
          <p className="aesthetic-card__body pending-notice-banner__body">
            <span>
              <strong>Status — Pending client approval:</strong> The formal
              Privacy Policy for {SITE_CONFIG.fullBrandTitle} will be published
              here once reviewed and provided by Archana Mahajan.
            </span>
          </p>
        </div>
        <p>
          At present, this website does not embed advertising pixels, analytics
          trackers, or hidden third-party scripts on initial page load. Details
          submitted through the consultation enquiry form are used solely to
          respond to your enquiry.
        </p>
        <p>
          <strong>Embedded YouTube media:</strong> Video players on the Home and
          Media pages use YouTube&apos;s privacy-enhanced domain (
          <code>youtube-nocookie.com</code>) and load only after you click to
          play. Once activated, YouTube&apos;s own privacy policy applies.
        </p>
        <p>
          <Link href="/connect" className="inline-link">
            Return to Connect <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
