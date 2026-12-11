/* Client-approved content lives here. Anything the client has not supplied is left
   empty on purpose: the UI renders nothing for an empty entry rather than showing
   placeholder business information. See MOM_IMPLEMENTATION_REPORT.md for what is
   still needed and where each value goes. */

export const contact = {
  linkedin: "https://www.linkedin.com/company/retention-max/",
  instagram: "https://www.instagram.com/retention_max",
  /** Digits only, with country code. */
  whatsapp: "919545553455",
};

export const whatsappLink = (text = "Hi RetentionMax, I’d like to discuss improving customer retention for my brand.") =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

/** Client logos on the home page. */
export const clients = [
  { name: "GoBoult", logo: "/clients/goboult.png", width: 215, height: 41 },
  { name: "Outdoor Goats", logo: "/clients/outdoor-goats.png", width: 398, height: 35 },
  { name: "Bliss Natural", logo: "/clients/bliss-natural.png", width: 132, height: 90 },
  { name: "PetChef", logo: "/petchef-logo.png", width: 320, height: 96 },
  { name: "Mackly", logo: "/clients/mackly.png", width: 234, height: 80 },
  { name: "MuscleTech India", logo: "/clients/muscletech.png", width: 168, height: 80 },
  { name: "Fizzy Goblet", logo: "/clients/fizzy-goblet.png", width: 55, height: 80 },
  { name: "Samah", logo: "/clients/samah.png", width: 181, height: 74 },
  { name: "Swashaa", logo: "/clients/swashaa.png", width: 550, height: 80 },
  { name: "Lumina Breeze", logo: "/clients/lumina-breeze.png", width: 124, height: 80 },
  { name: "Vagabond Experiences", logo: "/clients/vagabond-experiences.png", width: 294, height: 80 },
  { name: "Bubber Couture", logo: "/clients/bubber-couture.png", width: 125, height: 80 },
  { name: "Avana New Zealand", logo: "/clients/avana-new-zealand.png", width: 408, height: 80 },
  { name: "Hamster London", logo: "/clients/hamster-london.png", width: 219, height: 80 },
  { name: "The Dough Therapy", logo: "/clients/dough-therapy.png", width: 178, height: 80 },
  { name: "Floral Art", logo: "/clients/floral-art.png", width: 61, height: 75 },
  { name: "Kashmkari", logo: "/clients/kashmkari.png", width: 131, height: 80 },
  { name: "The Leaf Bud", logo: "/clients/leaf-bud.png", width: 80, height: 80 },
];

export type Testimonial = { quote: string; name: string; role: string; logo?: { src: string; alt: string } };

export const testimonials: Testimonial[] = [
  {
    quote: "RetentionMax helped us stop thinking in campaigns and start thinking in customer journeys.",
    name: "Nayan Shah",
    role: "Co-founder, PetChef",
    logo: { src: "/petchef-logo.png", alt: "PetChef" },
  },
];

export type FaqEntry = { question: string; answer: string };
/** Approved FAQ for the AI widget. Pending the approved document from Ganesh. Entries added
    here are given to the assistant as its source of truth (see app/api/chat/route.ts). */
export const faq: FaqEntry[] = [];

export type RewardsContent = { eyebrow: string; title: string; intro: string; pillars: { name: string; detail: string }[] };
/** Rewards, Referrals & Loyalty section. Pending approved business content. The section
    stays hidden until this is filled in. */
export const rewards: RewardsContent | null = null;
