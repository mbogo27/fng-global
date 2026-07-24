export const site = {
  name: "Faith Njogu Global",
  shortName: "Faith Njogu",
  tagline: "Transforming Relationships",
  description:
    "Faith Njogu is a certified marriage counselor and relationship coach in Nairobi, Kenya, helping individuals and couples reignite love, resolve conflict, and build thriving, joy-filled relationships.",
  url: "https://faithnjogu.com",
  phone: "0720 399 323",
  phoneHref: "tel:+254720399323",
  whatsapp: "254720399323",
  email: "info@faithnjogu.com",
  address: "Nairobi Hazina Towers, 16th Floor, Room 1",
  logo: "/images/faith-njogu-logo-4.png",
  heroImage: "/images/faith-njogu-hero-cover-1-1-2.png",
  serviceHeroImage: "/images/faith-njogu-service-page-hero-bg-1.png",
  social: [
    { name: "Facebook", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "YouTube", href: "#" },
  ],
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Marriage Counseling", href: "/services/marriage-counseling" },
      { label: "Couples Therapy", href: "/services/couples-therapy" },
      { label: "Pre-Marital Counseling", href: "/services/pre-marital-counseling" },
      { label: "Relationship Coaching", href: "/services/relationship-coaching" },
      { label: "Personal Therapy", href: "/services/personal-therapy" },
      { label: "Financial Coaching", href: "/services/financial-coaching" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Magnetize Your Love", href: "/programs/magnetize-your-love" },
      { label: "Spicy Love Masterclass", href: "/programs/spicy-love-masterclass" },
    ],
  },
  { label: "Assessment", href: "/assessment" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Programs", href: "/programs" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Free Assessment", href: "/assessment" },
    { label: "Ask Faith", href: "/ask-faith" },
    { label: "Free Guide", href: "/resources/5-signs-your-marriage-needs-support" },
  ],
  services: [
    { label: "Marriage Counseling", href: "/services/marriage-counseling" },
    { label: "Couples Therapy", href: "/services/couples-therapy" },
    { label: "Pre-Marital Counseling", href: "/services/pre-marital-counseling" },
    { label: "Relationship Coaching", href: "/services/relationship-coaching" },
    { label: "Personal Therapy", href: "/services/personal-therapy" },
    { label: "Financial Coaching", href: "/services/financial-coaching" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Client Forms", href: "/client-forms" },
  ],
};

export const asSeenOn = [
  { name: "Tuko", logo: "/images/tuko-logo.png" },
  { name: "GBS TV", logo: "/images/gbstv-logo.png" },
];
