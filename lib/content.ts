export interface ConsultationPreviewItem {
  readonly number: string;
  readonly title: string;
  readonly summary: string;
  readonly suitableFor: string;
}

export interface ApproachPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqBullet {
  readonly label: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
  readonly bulletsLead?: string;
  readonly bullets?: readonly FaqBullet[];
  readonly closingNote?: string;
}

export const ABOUT_CONTENT = {
  eyebrow: "About Me – Archana Mahajan",
  headline: "About Me – Archana Mahajan",
  subtitle: "A Journey of Purpose, Compassion & Positive Change",
  lead: "I am Archana Mahajan, a Tarot Reader, Numerologist, Astrologer, Healer, Counsellor and the founder of The Ultimate Path.",
  storyParagraphs: [
    "My philosophy in life is rooted in the belief that our existence becomes truly meaningful when we grow not only as individuals but also contribute positively to the lives of others and the world around us.",
    "My passion lies in understanding people, human behaviour and the deeper patterns of life. Through Tarot, Numerology, Astrology, Vastu and Chakra Healing, I strive to guide individuals towards self-awareness, emotional balance, clarity and personal growth.",
    "Beyond my professional journey, I have a deep commitment towards community service and social welfare. I believe in giving back to society, supporting meaningful causes and creating awareness about issues that affect our communities.",
    "Environmental conservation is particularly close to my heart. I strongly believe that protecting nature is a collective responsibility. I am passionate about spreading awareness about environmental issues, encouraging sustainable practices and inspiring people to become more conscious of their responsibility towards our planet.",
    "For me, spirituality is not limited to personal growth; it is also about compassion, kindness, responsibility and making a positive difference in the world.",
    "Through my professional work and social initiatives, I aspire to touch lives, spread awareness and contribute towards a more conscious, compassionate and harmonious society.",
    "My belief is simple: When we transform ourselves, we create the possibility of transforming the world around us.",
    "Welcome to The Ultimate Path – a journey of self-discovery, healing and meaningful living.",
  ],
  approach: {
    eyebrow: "Reflective approach",
    heading: "Listening first, with clear boundaries.",
    principles: [
      {
        number: "01",
        title: "Grounded conversation",
        description:
          "Every session centres on the real question you bring, giving space to talk things through calmly without pressure or fear-based language.",
      },
      {
        number: "02",
        title: "Personal agency",
        description:
          "Tarot offers perspective and reflection; your decisions remain your own at every step.",
      },
      {
        number: "03",
        title: "Respectful discretion",
        description:
          "Consultations are conducted one-to-one with care for your privacy and clear ethical boundaries around medical, legal, or financial matters.",
      },
    ] satisfies readonly ApproachPrinciple[],
  },
  publicVoice: {
    eyebrow: "Public voice",
    heading: "Conversations on tarot, perspective, and responsible practice.",
    copy: "Before reaching out for a consultation, visitors can listen to Archana in her featured podcast collaboration with Soulful Moms of India or explore her YouTube, Instagram, and Facebook channels.",
    podcastCta: "Watch the Soulful Moms of India conversation",
    mediaCta: "Explore Media & Social",
  },
  values: {
    eyebrow: "Nature & Community",
    heading: "Beyond Spirituality – A Heart for Humanity",
    paragraphs: [
      "True healing begins when we learn to care beyond ourselves.",
      "At The Ultimate Path, I believe that life’s purpose is not just about personal growth, success or spiritual awakening. It is also about compassion, kindness and making a positive difference in the lives of others.",
      "Alongside my work in Tarot, Numerology, Vastu and holistic healing, I feel deeply connected to social service and the responsibility we all share towards society.",
      "For me, every act of kindness matters. A little care, a moment of attention, a warm smile or a small gesture of giving can bring happiness and hope into someone’s life.",
      "On Children’s Day, I had the joy of spending precious moments with underprivileged children, sharing sweets, distributing little gifts and, most importantly, sharing smiles and affection with them.",
      "Those moments reminded me that happiness is not always found in what we receive, but often in what we give.",
      "I believe that spirituality is incomplete without humanity. The knowledge and wisdom we gain should make us more compassionate, more understanding and more willing to serve.",
      "My endeavour is to continue bringing positive change in whatever way I can — by guiding individuals through their personal journeys and by extending a helping hand to those who need care and support.",
      "Because the true essence of life lies not only in finding our own path, but also in lighting the way for someone else.",
      "With compassion in my heart and service as my intention.",
    ],
    signature: "– The Ultimate Path",
  },
} as const;

export const HOME_CONTENT = {
  hero: {
    eyebrow: "THE ULTIMATE PATH",
    headline: "Discover Yourself. Heal Within. Transform Your Life.",
    servicesLine:
      "Tarot · Numerology · Astrology · Vastu · Energy Healing · Spiritual Counselling",
    lead: "Every soul has a story, every life has a purpose, and every challenge carries an opportunity for transformation. At The Ultimate Path, we guide you towards clarity, healing, balance and the wisdom to create a more meaningful life.",
    primaryCta: { label: "Enquire about a consultation", href: "/connect" },
    secondaryCta: { label: "Meet Archana", href: "/about-archana" },
    footnote: "Online & Offline Consultations · Gorakhpur",
  },
  intro: {
    eyebrow: "Golden Universe & The Practice",
    heading: "A calm, sacred space to reconnect with your inner clarity.",
    paragraphs: [
      "Life often brings crossroads where quiet reflection matters more than hurried answers. Consultations at The Ultimate Path begin with listening—understanding your life's patterns with empathy and confidentiality.",
      "Available both online and offline, each session respects your free will and supports you in making conscious, grounded choices.",
    ],
  },
  quietGuidance: {
    eyebrow: "Quiet Guidance",
    quote:
      "I listen to your story, understand your energies, explore your life's patterns and guide you with compassion-because your journey deserves more than answers; it deserves understanding.",
    brand: "THE ULTIMATE PATH",
    tagline: "A journey of understanding, healing and transformation.",
  },
  reflectiveSpread: {
    eyebrow: "Reflective Spread",
    heading: "Seeing the patterns clearly before your next step.",
    copy: "A thoughtful tarot reading turns uncertainty into calm perspective—illuminating the choices before you while your own wisdom stays at the centre.",
    ctaLabel: "Read consultation guide",
    ctaHref: "/consultations",
  },
  consultations: {
    eyebrow: "Consultations",
    heading: "Personal consultations, available Online & Offline.",
    lead: "Every consultation is shaped around your needs. Reach out directly to discuss your question and confirm format and scheduling.",
    ctaLabel: "Read consultation guide",
    items: [
      {
        number: "01",
        title: "One-to-one personal reading",
        summary:
          "A private, confidential session exploring your current concerns, emotional patterns, and possibilities ahead.",
        suitableFor:
          "Available online and offline by direct enquiry.",
      },
      {
        number: "02",
        title: "Clarity & conscious direction",
        summary:
          "Gain perspective around relationships, career dilemmas, or turning points without pressure or fear-based claims.",
        suitableFor:
          "Thoughtful space to weigh choices with greater awareness.",
      },
      {
        number: "03",
        title: "Holistic guidance & listening",
        summary:
          "Compassionate, non-judgmental conversation focused on reflection, emotional balance, and conscious personal choices.",
        suitableFor:
          "Ideal when you want unhurried, personal support.",
      },
    ] satisfies readonly ConsultationPreviewItem[],
  },
  meetArchana: {
    eyebrow: "About Me – Archana Mahajan",
    heading: "A Journey of Purpose, Compassion & Positive Change",
    paragraphs: [
      "I am Archana Mahajan, a Tarot Reader, Numerologist, Astrologer, Healer, Counsellor and the founder of The Ultimate Path.",
      "My passion lies in understanding people, human behaviour and the deeper patterns of life. Through Tarot, Numerology, Astrology, Vastu and Chakra Healing, I strive to guide individuals towards self-awareness, emotional balance, clarity and personal growth.",
    ],
    ctaLabel: "Read Archana's full story",
    ctaHref: "/about-archana",
  },
  community: {
    eyebrow: "Nature & Community",
    heading: "Beyond Spirituality – A Heart for Humanity",
    paragraphs: [
      "True healing begins when we learn to care beyond ourselves.",
      "On Children’s Day, I had the joy of spending precious moments with underprivileged children, sharing sweets, distributing little gifts and, most importantly, sharing smiles and affection with them.",
    ],
    signature: "– The Ultimate Path",
    ctaLabel: "Read her full community story",
    ctaHref: "/about-archana#values",
  },
  faq: {
    eyebrow: "Common Questions",
    heading: "Clear answers before you reach out.",
    ctaLabel: "View all consultation FAQs",
    ctaHref: "/consultations#faq",
    items: [
      {
        question: "Who offers tarot readings at The Ultimate Path?",
        answer:
          "Archana Mahajan conducts consultations at The Ultimate Path, Gorakhnath, Gorakhpur - 273015.",
      },
      {
        question: "How can I enquire about a tarot reading?",
        answer:
          "You can submit the consultation enquiry form on the Consultations or Connect page, reach Archana directly on +91 90769 77905 or +91 80526 23615, email jaidevarchana1@gmail.com, or connect through Archana's official Instagram or Facebook profiles.",
      },
      {
        question: "What Should You Expect from a Consultation?",
        answer:
          "At The Ultimate Path, every consultation is a personalised journey towards clarity, self-awareness and positive transformation. During your session, we take time to understand your concerns, challenges and life circumstances. Through Tarot Reading, Numerology, Astrology, Vastu and Energy Healing, we explore the patterns influencing your life and help you gain a deeper understanding of your situation.",
        bulletsLead: "You can expect:",
        bullets: [
          {
            label: "Clarity & Guidance",
            description:
              "A better understanding of your current situation and possible paths ahead.",
          },
          {
            label: "Self-Discovery",
            description:
              "Insights into your strengths, challenges, personality and life patterns.",
          },
          {
            label: "Practical Solutions",
            description:
              "Simple, personalised suggestions and actionable steps to help you move forward.",
          },
          {
            label: "Emotional Support",
            description:
              "A safe, compassionate and non-judgmental space to express yourself.",
          },
          {
            label: "Positive Direction",
            description:
              "Guidance to help you make informed decisions and create greater harmony in life.",
          },
        ],
        closingNote:
          "Every consultation is unique and tailored to your individual needs.",
      },
      {
        question: "Does a tarot reading replace medical, legal, or financial advice?",
        answer:
          "No. Tarot readings are for personal reflection only and are never a substitute for qualified medical, mental-health, legal, or financial support.",
      },
    ] satisfies readonly FaqItem[],
  },
} as const;

export const CONSULTATIONS_CONTENT = {
  eyebrow: "Consultations",
  headline: "Personal tarot consultations",
  lead: "Thoughtful, confidential consultations with Archana Mahajan—available Online & Offline to give you space to pause, reflect, and move forward with clarity.",
  formatHeading: "Online & Offline Consultations",
  formatDescription:
    "Sessions are available both online and in person (Gorakhnath, Gorakhpur - 273015). Reach out through the enquiry form or on +91 90769 77905 / +91 80526 23615 to confirm format, timing, and fee details with Archana.",
  stepsHeading: "How an enquiry and session work",
  steps: [
    {
      step: "01",
      title: "Share what brings you here",
      description:
        "Submit the consultation enquiry form or reach Archana directly at +91 90769 77905 or +91 80526 23615 with a brief note about the consultation you are looking for.",
    },
    {
      step: "02",
      title: "Confirm format and timing",
      description:
        "Agree directly with Archana on an online or offline format, session timing, and any practical details before your reading.",
    },
    {
      step: "03",
      title: "Explore the cards together",
      description:
        "Have an unhurried, one-to-one reading focused on listening, reflection, and fresh perspective.",
    },
    {
      step: "04",
      title: "Carry the insight forward",
      description:
        "Leave with clear reflections to support your own judgment—your choices always remain your own.",
    },
  ],
  boundariesHeading: "What tarot can and cannot offer",
  canOffer: [
    "A calm, attentive one-to-one space to look at a personal question from a fresh perspective.",
    "Thoughtful exploration of patterns, choices, and turning points in everyday life.",
    "Respectful conversation grounded in listening and personal agency.",
  ],
  cannotOffer: [
    "Guaranteed future predictions, fixed outcomes, or promises of specific life results.",
    "Medical diagnosis, mental-health treatment, psychotherapy, legal counsel, or financial advice.",
    "Pressure-led upsells or instant online automated readings.",
  ],
  faqs: [
    ...HOME_CONTENT.faq.items,
    {
      question: "Do I need to share sensitive personal documents before an enquiry?",
      answer:
        "No. You only need to share your name, preferred way to be reached, and a brief question or topic when you reach out or submit an enquiry.",
    },
    {
      question: "Are session fees or fixed time slots listed online?",
      answer:
        "Not at this stage. Consultation format (online or offline), timing, and applicable fee details are shared directly by Archana when you enquire.",
    },
  ] satisfies readonly FaqItem[],
} as const;

export const CONNECT_CONTENT = {
  eyebrow: "Connect",
  headline: "Start a consultation enquiry",
  lead: "Send an online or offline consultation enquiry below, reach +91 90769 77905 or +91 80526 23615, email jaidevarchana1@gmail.com, or connect through verified social channels.",
  callHeading: "Direct phone & email enquiry",
  callNote:
    "Reach Archana directly at +91 90769 77905 or +91 80526 23615, or email jaidevarchana1@gmail.com to confirm format and availability.",
  locationHeading: "Public location reference",
  socialHeading: "Official social channels",
  socialNote:
    "Follow or message Archana only through these verified destinations.",
} as const;
