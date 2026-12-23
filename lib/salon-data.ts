export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  duration: string;
  audience: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  iconName: "scissors" | "palette" | "sparkles" | "crown";
}

export interface FullServiceMenuCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    detail: string;
    duration: string;
    price: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  specialty: string;
  handle: string;
  bio: string;
  image: string;
  imageAlt: string;
  experience: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  date: string;
  service: string;
  initials: string;
}

export const BRAND = {
  name: "Atelier Blanche",
  wordmark: "ATELIER BLANCHE",
  tagline: "Luxury Unisex Hair & Grooming Studio",
  city: "Bandra West, Mumbai",
  address: "24 Pali Hill Road, Bandra West, Mumbai 400050",
  phone: "+91 22 4890 6214",
  phoneHref: "tel:+912248906214",
  email: "namaste@atelierblanche.in",
  emailHref: "mailto:namaste@atelierblanche.in",
  instagram: "@atelierblanche.in",
  hours: [
    { days: "Tue – Sun", time: "10:00 AM – 8:30 PM" },
    { days: "Monday", time: "By Private Appointment" },
  ],
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "About", href: "#about" },
];

export const MARQUEE_TAGS = [
  "CUT & FADE",
  "BALAYAGE",
  "BEARD SCULPT",
  "KERATIN",
  "BRIDAL & GROOM",
  "SCALP SPA",
  "GLOBAL COLOUR",
  "BLOWOUT",
  "TEXTURE & CURLS",
];

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: "cut-grooming",
    title: "Cut & Grooming",
    description:
      "Precision cuts for women and men, tailored skin fades, beard sculpting, and effortless styling shaped around your natural fall.",
    priceFrom: "From ₹1,200",
    duration: "45–75 min",
    audience: "Women & Men",
    image: "/images/service-cut.jpg",
    imageAlt: "Indian hairstylist crafting a precision haircut with Japanese shears",
    iconName: "scissors",
  },
  {
    id: "colour-balayage",
    title: "Colour & Balayage",
    description:
      "Hand-painted honey balayage, dimensional brunettes, global colour, glossing, and subtle grey blending formulated for Indian hair.",
    priceFrom: "From ₹4,500",
    duration: "2–3.5 hrs",
    audience: "Women & Men",
    image: "/images/service-colour.jpg",
    imageAlt: "Colourist hand-painting warm caramel balayage highlights on dark hair",
    iconName: "palette",
  },
  {
    id: "spa-treatments",
    title: "Hair Spa & Rituals",
    description:
      "Botanical scalp rituals, keratin smoothing, nanoplastia, and bond-repair treatments engineered for coastal Indian humidity.",
    priceFrom: "From ₹2,200",
    duration: "60–120 min",
    audience: "Unisex Ritual",
    image: "/images/service-spa.jpg",
    imageAlt: "Warm Ayurvedic-inspired botanical oil hair spa ritual with steamed ivory towels",
    iconName: "sparkles",
  },
  {
    id: "bridal-groom",
    title: "Bridal & Groom",
    description:
      "Complete wedding artistry for brides, grooms, and families — from private trials to sangeet, cocktail, and phera styling.",
    priceFrom: "From ₹12,500",
    duration: "Bespoke",
    audience: "Brides & Grooms",
    image: "/images/portfolio-groom.jpg",
    imageAlt: "Indian groom in ivory raw silk bandhgala with refined wedding styling",
    imagePosition: "50% 18%",
    iconName: "crown",
  },
];

export const FULL_SERVICE_MENU: FullServiceMenuCategory[] = [
  {
    id: "women",
    label: "Women's Hair",
    description: "Tailored silhouettes, movement cuts, and editorial finishes.",
    items: [
      { name: "Signature Cut & Finish", detail: "Consultation, detox cleanse, precision cut, blowout", duration: "60 min", price: "₹1,800" },
      { name: "Director Cut & Restyle", detail: "Complete silhouette redesign with senior lead", duration: "75 min", price: "₹2,800" },
      { name: "Editorial Blowout", detail: "Bouncy, glassy, or lived-in waves with heat shield", duration: "45 min", price: "₹1,400" },
      { name: "Fringe & Face-Frame Polish", detail: "Quick curtain bangs or contour shaping", duration: "20 min", price: "₹750" },
    ],
  },
  {
    id: "men",
    label: "Men's Grooming",
    description: "Sharp barbering, modern textured crops, and beard architecture.",
    items: [
      { name: "Classic / Skin Fade & Style", detail: "Precision scissor-and-clipper work with wash", duration: "45 min", price: "₹1,200" },
      { name: "Director Cut & Scalp Reset", detail: "Tailored cut, cooling massage, matte finish", duration: "60 min", price: "₹1,900" },
      { name: "Beard Sculpt & Hot Towel", detail: "Straight-razor line-up, steam towel, cedar oil", duration: "30 min", price: "₹850" },
      { name: "Men's Natural Grey Blending", detail: "Ammonia-free translucent tone-down", duration: "40 min", price: "₹2,600" },
    ],
  },
  {
    id: "colour",
    label: "Colour & Treatments",
    description: "Formulated to lift dark Indian bases cleanly without brassiness.",
    items: [
      { name: "Hand-Painted Balayage", detail: "Custom caramel, honey, or mocha dimension + gloss", duration: "3 hrs", price: "₹7,500" },
      { name: "Global Colour & Shine Gloss", detail: "Root-to-tip rich pigment with bond protector", duration: "2 hrs", price: "₹4,500" },
      { name: "Bhringraj & Argan Scalp Spa", detail: "Warm oil ritual, steam therapy, lymphatic massage", duration: "60 min", price: "₹2,200" },
      { name: "Humidity-Shield Keratin", detail: "Formaldehyde-free frizz control up to 4 months", duration: "3 hrs", price: "₹8,800" },
    ],
  },
  {
    id: "wedding",
    label: "Bridal & Groom",
    description: "Private suite styling or on-location wedding weekend teams.",
    items: [
      { name: "Bridal Hair Design & Trial", detail: "Pre-wedding consultation, mogra/accessory placement", duration: "2.5 hrs", price: "₹12,500" },
      { name: "Groom Wedding Prep Ritual", detail: "Cut, beard sculpt, mini facial, wedding-day styling", duration: "90 min", price: "₹5,200" },
      { name: "Sangeet & Reception Styling", detail: "Sculpted waves, sleek buns, or textured updos", duration: "75 min", price: "₹4,800" },
      { name: "Family & Party Suite", detail: "Dedicated stylists for up to 6 guests", duration: "Bespoke", price: "On Request" },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p-1",
    src: "/images/hero-editorial.jpg",
    alt: "Warm honey-caramel wavy hair in amber editorial lighting",
    title: "Warm Caramel Waves",
    category: "Colour",
  },
  {
    id: "p-2",
    src: "/images/portfolio-mens-fade.jpg",
    alt: "Indian man with sharp tapered skin fade and sculpted beard",
    title: "Tapered Fade & Beard Sculpt",
    category: "Men's Grooming",
  },
  {
    id: "p-3",
    src: "/images/portfolio-curls.jpg",
    alt: "Indian woman with voluminous defined natural curls",
    title: "Defined Natural Curls",
    category: "Texture",
  },
  {
    id: "p-4",
    src: "/images/portfolio-groom.jpg",
    alt: "Indian groom in ivory bandhgala with swept-back hair",
    title: "Editorial Groom Finish",
    category: "Bridal & Groom",
  },
  {
    id: "p-5",
    src: "/images/portfolio-gloss.jpg",
    alt: "Rich espresso brunette blowout with reflective gloss",
    title: "Espresso Mirror Gloss",
    category: "Treatment",
  },
  {
    id: "p-6",
    src: "/images/service-spa.jpg",
    alt: "Botanical scalp spa ritual with warm ivory linen towel wrap",
    title: "Botanical Scalp Ritual",
    category: "Hair Spa",
  },
  {
    id: "p-7",
    src: "/images/service-cut.jpg",
    alt: "Precision shear work during a unisex haircut in Bandra",
    title: "Bespoke Layering",
    category: "Cut",
  },
  {
    id: "p-8",
    src: "/images/service-colour.jpg",
    alt: "Hand-painted balayage foil-free artistry in warm tones",
    title: "Lived-In Dimension",
    category: "Colour",
  },
];

export const ABOUT_STATS = [
  { value: "9+", label: "Years in Mumbai" },
  { value: "4,800+", label: "Returning Clients" },
  { value: "4", label: "Industry Awards" },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "meera",
    name: "Meera Nair",
    specialty: "Senior Colour Director",
    handle: "@meeranair.colour",
    bio: "11 years shaping colour across Mumbai and Paris. Renowned for honey balayage, espresso glossing, and subtle grey blending for men and women.",
    image: "/images/team-meera.jpg",
    imageAlt: "Portrait of Meera Nair, Senior Colour Director at Atelier Blanche",
    experience: "11 Years",
  },
  {
    id: "rohan",
    name: "Rohan Kulkarni",
    specialty: "Master Stylist & Grooming Lead",
    handle: "@rohankulkarni.hair",
    bio: "Specialises in architectural cuts, crisp tapered fades, beard sculpting, and low-maintenance shapes built for dense Indian hair textures.",
    image: "/images/team-rohan.jpg",
    imageAlt: "Portrait of Rohan Kulkarni, Master Stylist and Grooming Lead",
    experience: "9 Years",
  },
  {
    id: "ananya",
    name: "Ananya Deshmukh",
    specialty: "Bridal, Texture & Spa Director",
    handle: "@ananyadeshmukh.studio",
    bio: "Known for modern bridal updos, groom-day prep rituals, curly-hair carving, and deeply restorative botanical scalp therapies.",
    image: "/images/team-ananya.jpg",
    imageAlt: "Portrait of Ananya Deshmukh, Bridal and Texture Director",
    experience: "8 Years",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "I have visited salons across Mumbai and Delhi, and never felt so genuinely listened to. Meera lifted my dark hair into the softest caramel without a hint of brassiness.",
    name: "Kavya Menon",
    date: "2 months ago",
    service: "Balayage & Gloss",
    initials: "KM",
  },
  {
    id: "t-2",
    quote:
      "Finally a studio where men's grooming feels just as thoughtful as couture styling. Rohan nailed my fade, sculpted the beard cleanly, and the scalp ritual felt unreal.",
    name: "Arjun Malhotra",
    date: "3 weeks ago",
    service: "Cut & Beard Sculpt",
    initials: "AM",
  },
  {
    id: "t-3",
    quote:
      "Atelier Blanche styled both my bridal look and my husband's entire groom party. Calm energy, flawless timing, and hair that held up through five hours of sangeet dancing.",
    name: "Neha Kapoor",
    date: "1 month ago",
    service: "Bridal & Groom Suite",
    initials: "NK",
  },
];

export const BOOKING_SERVICES = [
  "Cut & Styling (Women)",
  "Cut, Fade & Grooming (Men)",
  "Beard Sculpt & Hot Towel",
  "Balayage & Colour Consultation",
  "Men's Grey Blending",
  "Hair Spa / Keratin Ritual",
  "Bridal & Groom Artistry",
];
