import { buildWhatsAppUrl } from "@/lib/utils";

export type SiteSettings = {
  name: string;
  title: string;
  tagline: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  emailPrimary: string;
  emailSecondary: string;
  addressLines: string[];
  /** Year of the clinic's current registration. Update after each renewal. */
  registrationYear: number;
  serviceHours: { label: string; value: string }[];
  googleMapsUrl: string;
  bookingUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
};

export type HomepageSectionConfig = {
  heroEyebrow: string;
  heroTitle: string;
  heroBody: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  proofStats: { label: string; value: string }[];
};

export type DoctorProfile = {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  specialties: string[];
};

export type TreatmentPage = {
  slug: string;
  category: string;
  title: string;
  shortTitle: string;
  summary: string;
  idealFor: string;
  heroTag: string;
  benefits: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
  image: string;
  ctaText?: string;
};

export type GalleryItem = {
  title: string;
  category: string;
  description: string;
  image: string;
  /** Which part of the photo to keep when the card crops it, e.g. "left center". */
  focus?: string;
};

export type FeaturedReview = {
  reviewerName: string;
  rating: number;
  quote: string;
  sourceUrl: string;
  sourceType: "google";
  approved: boolean;
};

/**
 * The one place for opening times: booking days, "open now" and Google's data all use this.
 * Days: 0 = Sunday to 6 = Saturday. Hours use the 24-hour clock. Update serviceHours below to match.
 */
export const openingSchedule = [
  { days: [2, 3, 4, 5], open: 17, close: 19 },
  { days: [6], open: 15, close: 19 },
  { days: [0], open: 9, close: 14 }
];

/** Holidays when the clinic is shut on a normal open day (year-month-day). Add new dates here. */
export const closedDates = [
  "2026-12-24", // Unduwap Full Moon Poya Day
  "2026-12-25" // Christmas Day
];

export const siteSettings: SiteSettings = {
  name: "Smile Hub",
  title: "Smile Hub Premium Dental Care",
  tagline: "Warm, modern dental care in the heart of Kandy.",
  phonePrimary: "+94 777 51 34 51",
  phoneSecondary: "+94 817 454 455",
  whatsappNumber: "+94777513451",
  emailPrimary: "info@smilehub.lk",
  emailSecondary: "smilehubsl@gmail.com",
  addressLines: [
    "951, 1st Floor, Art Lanka Building",
    "Peradeniya Road",
    "Kandy",
    "Opposite Damro Showroom"
  ],
  registrationYear: 2026,
  serviceHours: [
    { label: "Tuesday to Friday", value: "5:00 PM – 7:00 PM" },
    { label: "Saturday", value: "3:00 PM – 7:00 PM" },
    { label: "Sunday", value: "9:00 AM – 2:00 PM" },
    { label: "Monday", value: "Closed" }
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile%20Hub%20Premium%20Dental%20Care%2C%20Kandy",
  bookingUrl: "/book",
  // Add the clinic's real profile addresses. Empty links are not shown.
  instagramUrl: "",
  facebookUrl: "",
  tiktokUrl: "",
  youtubeUrl: ""
};

export const homepageSections: HomepageSectionConfig = {
  heroEyebrow: "Premium dental care in Kandy",
  heroTitle: "Premium dental care with clear explanations and a calmer clinic experience.",
  heroBody:
    "Smile Hub helps patients feel comfortable, informed, and looked after from the first WhatsApp message to the final appointment.",
  heroPrimaryCta: "Chat on WhatsApp",
  heroSecondaryCta: "Book consultation",
  proofStats: [
    { label: "Google rating", value: "5.0" },
    { label: "Location", value: "Peradeniya Road, Kandy" },
    { label: "Booking", value: "WhatsApp-first" }
  ]
};

export const trustHighlights = [
  {
    title: "Comfort-first care",
    description: "Thoughtful care and calm communication.",
    icon: "Heart",
    image: "/images/why/comfort-care.webp"
  },
  {
    title: "Digital diagnostics",
    description: "Modern radiographs for clear next steps.",
    icon: "Cpu",
    image: "/images/clinic-reception.webp"
  },
  {
    title: "Mobile booking",
    description: "Fast WhatsApp booking in one tap.",
    icon: "Smartphone",
    image: "/images/hero-bright-bg.webp"
  },
  {
    title: "Central location",
    description: "Easy to find on Peradeniya Road.",
    icon: "MapPin",
    image: "/images/hero-premium-bg.webp"
  }
];

export const doctors: DoctorProfile[] = [
  {
    name: "Smile Hub Clinical Team",
    role: "Patient-first dental care team",
    bio: "The Smile Hub team focuses on clear explanations, gentle chairside care, and treatment journeys that feel organized and reassuring for families and working professionals.",
    credentials: ["Modern diagnostic workflow", "Comfort-focused consultations", "Comprehensive treatment planning"],
    specialties: ["Preventive care", "Restorative care", "Cosmetic smile planning", "Orthodontic guidance"]
  },
  {
    name: "Doctor-led treatment planning",
    role: "Personalized smile roadmap",
    bio: "Every treatment path is built around oral health, function, aesthetics, and long-term confidence, with recommendations explained in plain language before any decision is made.",
    credentials: ["Patient-centered communication", "Step-by-step care planning", "Technology-supported diagnosis"],
    specialties: ["Case explanation", "Treatment sequencing", "Review-led patient trust"]
  }
];

export const treatments: TreatmentPage[] = [
  {
    slug: "/protect-smile-preventive-kids-kandy",
    category: "Protect & Smile",
    shortTitle: "Family Preventive & Kids Dentistry",
    title: "Family Preventive & Kids Dentistry",
    summary:
      "From childhood's first tooth to comprehensive adult maintenance, we provide expert care in a calm, welcoming environment designed for every member of your family.",
    idealFor: "Patients who want consistent maintenance, early detection, and healthier gums and teeth.",
    heroTag: "Healthy foundations",
    benefits: [
      "Catch dental issues early, preventing pain and costly treatment.",
      "Expert preventive care for adults and growing smiles.",
      "A curated, tranquil sanctuary thoughtfully designed for the comfort of your family."
    ],
    ctaText: "Begin Your Treatment Journey",
    process: [
      "Consultation and oral health check",
      "Cleaning and hygiene review",
      "Diagnostic imaging if needed",
      "Personalized next-step plan"
    ],
    faqs: [
      {
        question: "How often should I book a preventive visit?",
        answer: "Most patients benefit from a routine visit every six months, though timing can vary based on your oral health needs."
      },
      {
        question: "Do preventive visits include cleaning?",
        answer: "Yes. A preventive appointment can include an exam, professional cleaning, and tailored hygiene advice."
      }
    ],
    image: "/images/treatments/preventive.webp"
  },
  {
    slug: "/restore-implants-surgery-kandy",
    category: "Restore & Smile",
    shortTitle: "Complete Smile Restoration",
    title: "Complete Smile Restoration",
    summary:
      "Advanced implants, restorative therapies, and expert oral surgery designed to seamlessly rebuild your confidence. We focus on restoring comfortable function and a natural look.",
    idealFor: "Patients with damaged, painful, worn, or missing tooth structure who want function restored.",
    heroTag: "Repair with confidence",
    benefits: [
      "Replace missing teeth with carefully planned dental implants.",
      "Preserve your natural teeth with gentle restorative and root canal therapies.",
      "Expert oral surgery delivered in a calming, sophisticated environment.",
      "Seamlessly blend structural strength with premium aesthetics for a natural finish."
    ],
    process: [
      "Problem-focused consultation and diagnostics",
      "Treatment recommendation with options explained clearly",
      "Restorative procedure plan",
      "Aftercare and follow-up guidance"
    ],
    faqs: [
      {
        question: "Can you help if I already have tooth pain?",
        answer: "Yes. Restorative treatment is designed to assess pain, identify the cause, and recommend the right next step quickly."
      },
      {
        question: "Will I know my options before treatment starts?",
        answer: "Yes. Smile Hub emphasizes clear explanations so patients understand the options, process, and likely outcomes."
      }
    ],
    image: "/images/treatments/restorative.webp"
  },
  {
    slug: "/cosmetic-dentist-smile-makeovers-kandy",
    category: "Define & Smile",
    shortTitle: "Smile Makeovers & Cosmetic Dentistry",
    title: "Smile Makeovers & Cosmetic Dentistry",
    summary:
      "Transform your appearance with bespoke cosmetic treatments tailored to your unique facial features. We believe in defining your ideal smile with absolute precision, utilizing premium materials to deliver a radiant, natural, and enduring glow.",
    idealFor: "Patients looking for whitening, smile enhancement, and more confidence in photos, work, and social life.",
    heroTag: "Refine your smile",
    benefits: [
      "Preview your future smile with advanced digital imaging before any treatment begins.",
      "Improve shape and shade with ultra-thin, custom-crafted porcelain veneers.",
      "Achieve a luminous, deeply refreshed appearance with professional whitening therapies.",
      "Experience minimally invasive aesthetic contouring for better symmetry and balance."
    ],
    ctaText: "Begin Your Aesthetic Journey",
    process: [
      "Smile consultation and goals discussion",
      "Assessment of tooth color, shape, and balance",
      "Treatment plan with realistic outcomes",
      "Enhancement and maintenance guidance"
    ],
    faqs: [
      {
        question: "Is cosmetic treatment only about appearance?",
        answer: "No. The best cosmetic outcomes still respect oral health, function, and long-term comfort."
      },
      {
        question: "Can I ask for a natural-looking result?",
        answer: "Yes. Treatment planning should match your preferred level of brightness and refinement."
      }
    ],
    image: "/images/treatments/cosmetic.webp"
  },
  {
    slug: "/align-orthodontics-clear-aligners-kandy",
    category: "Align & Smile",
    shortTitle: "Orthodontics & Clear Aligners",
    title: "Orthodontics & Clear Aligners",
    summary:
      "Straighten your teeth with absolute precision and unmatched discretion. We offer modern, customized orthodontic solutions designed to define your perfect smile while complementing your lifestyle.",
    idealFor: "Patients with crowding, spacing, bite concerns, or cosmetic alignment goals.",
    heroTag: "Straighten with clarity",
    benefits: [
      "Straighten teeth discreetly with clear, removable aligners.",
      "Experience comfortable, impression-free planning with our highly accurate 3D intraoral scanners.",
      "Enjoy highly personalized, focused care within our calm, private clinic.",
      "Correct complex alignment and bite issues with modern, low-profile traditional bracket systems."
    ],
    ctaText: "Begin Your Alignment Journey",
    process: [
      "Initial assessment and alignment goals",
      "Bite and spacing review",
      "Treatment path recommendation",
      "Monitoring and progress guidance"
    ],
    faqs: [
      {
        question: "Can adults start orthodontic treatment?",
        answer: "Yes. Adults commonly begin alignment treatment for both cosmetic and functional reasons."
      },
      {
        question: "Will I understand the full journey before starting?",
        answer: "Yes. Smile Hub’s approach emphasizes clear expectations, timing, and step-by-step planning."
      }
    ],
    image: "/images/treatments/orthodontics-smile.webp"
  }
];

// Real photos of the clinic only. Add treatment-room photos here when available.
export const galleryItems: GalleryItem[] = [
  {
    title: "Reception",
    category: "Clinic",
    description: "The front desk, where every visit begins.",
    image: "/images/clinic-reception.webp"
  },
  {
    title: "Waiting lounge",
    category: "Clinic",
    description: "Comfortable seating while you wait for your appointment.",
    image: "/images/clinic-lounge.webp"
  },
  {
    title: "A calm welcome",
    category: "Details",
    description: "Natural materials, warm light and fresh flowers at the desk.",
    image: "/images/clinic-desk.webp",
    focus: "left center"
  },
  {
    title: "Signature wall",
    category: "Details",
    description: "Defining the Perfect Smile. Precisely. The words that greet you while you wait.",
    image: "/images/clinic-signature.webp"
  }
];

export const featuredReviews: FeaturedReview[] = [
  {
    reviewerName: "Upekha Atupola",
    rating: 5,
    quote:
      "Everything ran smoothly and on time, and the explanations made the entire visit feel comfortable and reassuring.",
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Smile%20Hub%20Premium%20Dental%20Care%2C%20Kandy",
    sourceType: "google",
    approved: true
  }
];

export const faqItems = [
  {
    question: "How do I book the fastest?",
    answer: "WhatsApp is the fastest way. You can also call us or fill in the form on the Book page."
  },
  {
    question: "Where is Smile Hub located?",
    answer:
      "Smile Hub Premium Dental Care is on Peradeniya Road in Kandy, at 951, 1st Floor, Art Lanka Building, opposite the Damro showroom."
  },
  {
    question: "Can I ask questions before booking?",
    answer: "Yes. Use WhatsApp or the contact form to ask about treatments, appointment timing, or how to prepare."
  },
  {
    question: "What kind of treatments do you offer?",
    answer:
      "We offer preventive care, restorative care, cosmetic dentistry, and orthodontic treatment, with advice based on your needs."
  }
];

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/treatments", label: "Treatments" },
  { href: "/pricing", label: "Pricing" },
  { href: "/team", label: "Our Team" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/patient-info", label: "Patient Info" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" }
] as const;

export const quickWhatsAppMessages = {
  general: buildWhatsAppUrl(
    siteSettings.whatsappNumber,
    "Hello Smile Hub, I would like to book a dental consultation."
  ),
  pain: buildWhatsAppUrl(
    siteSettings.whatsappNumber,
    "Hello Smile Hub, I need help with tooth pain and would like the earliest available appointment."
  ),
  braces: buildWhatsAppUrl(
    siteSettings.whatsappNumber,
    "Hello Smile Hub, I would like to ask about orthodontic treatment or braces."
  ),
  cosmetic: buildWhatsAppUrl(
    siteSettings.whatsappNumber,
    "Hello Smile Hub, I would like to ask about cosmetic dentistry and smile improvement."
  )
};
