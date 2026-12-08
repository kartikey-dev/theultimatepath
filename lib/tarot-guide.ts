import { TAROT_CELESTIAL_ALTAR } from "@/lib/assets";

export interface TarotHelpBenefit {
  readonly label: string;
  readonly description: string;
}

export const TAROT_GUIDE = {
  eyebrow: "Understanding Tarot",
  heading: "How Does Tarot Help You?",
  image: TAROT_CELESTIAL_ALTAR,
  introParagraphs: [
    "Sometimes, life doesn’t give us clear answers. Tarot helps us pause, reflect and find clarity within ourselves.",
    "Tarot is much more than a deck of cards. It is a powerful tool for self-exploration, intuitive guidance and understanding the different situations and patterns unfolding in our lives.",
    "Through Tarot, we explore the energies surrounding a situation, recognise emotional patterns, understand challenges and discover possibilities that may not have been visible to us before.",
  ],
  benefitsHeading: "How Can Tarot Help You?",
  benefits: [
    {
      label: "Gain Clarity",
      description:
        "Understand confusing situations and look at them from a fresh perspective.",
    },
    {
      label: "Understand Relationships",
      description:
        "Explore relationship dynamics, emotional connections and recurring patterns.",
    },
    {
      label: "Discover Yourself",
      description:
        "Recognise your strengths, fears, hidden potential and areas that need attention.",
    },
    {
      label: "Navigate Career & Finances",
      description:
        "Reflect on professional challenges, opportunities and possible directions.",
    },
    {
      label: "Emotional Healing",
      description:
        "Become more aware of unresolved emotions, inner conflicts and personal needs.",
    },
    {
      label: "Make Conscious Decisions",
      description:
        "Explore different possibilities and approach important life choices with greater awareness.",
    },
    {
      label: "Personal Growth",
      description:
        "Identify limiting beliefs and discover opportunities for positive change.",
    },
  ] satisfies readonly TarotHelpBenefit[],
  guidanceNotFate: {
    heading: "Tarot Is Guidance, Not Fate",
    paragraphs: [
      "Tarot does not take away your free will or make decisions on your behalf. It offers insights, encourages self-reflection and helps you become more conscious of your choices.",
      "Your future is not simply something that happens to you; it is also shaped by the choices you make today.",
    ],
  },
  journeyWithin: {
    heading: "Begin Your Journey Within",
    paragraphs: [
      "At The Ultimate Path, every Tarot session is approached with compassion, understanding and confidentiality. Our intention is to help you find clarity, reconnect with your inner wisdom and move forward with greater confidence and awareness.",
      "Because sometimes, the answers you are searching for begin with understanding yourself.",
    ],
    closingLine: "The Ultimate Path – Discover Yourself. Heal Within. Transform Your Life.",
  },
} as const;
