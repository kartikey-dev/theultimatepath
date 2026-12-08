import { ParallaxTarotBand } from "@/components/graphics/parallax-tarot-band";
import { TarotDivider } from "@/components/graphics/tarot-divider";
import { CommunityPreviewSection } from "@/components/home/community-preview";
import { ConsultationPreview } from "@/components/home/consultation-preview";
import { FaqPreviewSection } from "@/components/home/faq-preview";
import { FeaturedPodcastSection } from "@/components/home/featured-podcast";
import { FinalEnquirySection } from "@/components/home/final-enquiry";
import { HeroSection } from "@/components/home/hero";
import { IntroductionSection } from "@/components/home/introduction";
import { MeetArchanaSection } from "@/components/home/meet-archana";
import { QuietGuidanceSection } from "@/components/home/quiet-guidance";
import { SocialHighlightsSection } from "@/components/home/social-highlights";
import { TarotShowcaseSection } from "@/components/tarot/tarot-showcase";
import { TAROT_READING } from "@/lib/assets";
import { HOME_CONTENT } from "@/lib/content";

export default function HomePage() {
  const { reflectiveSpread } = HOME_CONTENT;

  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <TarotShowcaseSection />
      <TarotDivider />
      <ConsultationPreview />
      <ParallaxTarotBand
        eyebrow={reflectiveSpread.eyebrow}
        heading={reflectiveSpread.heading}
        copy={reflectiveSpread.copy}
        image={TAROT_READING}
        ctaLabel={reflectiveSpread.ctaLabel}
        ctaHref={reflectiveSpread.ctaHref}
      />
      <MeetArchanaSection />
      <QuietGuidanceSection />
      <FeaturedPodcastSection />
      <SocialHighlightsSection />
      <TarotDivider />
      <CommunityPreviewSection />
      <FaqPreviewSection />
      <FinalEnquirySection />
    </>
  );
}
