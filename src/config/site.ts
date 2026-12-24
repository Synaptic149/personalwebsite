import { services } from "@/config/services";

export const siteConfig = {
  name: "Dev Sahay",
  /** The company's full name, used in the footer and the legal line. */
  legalName: "Dev Sahay",
  tagline: "Electrical Engineering Student",
  /** A sentence under the logo in the footer. */
  summary:
    "Electrical Engineering student at Oregon Tech in the Portland metro area, building hardware, digital logic, and hands-on engineering projects.",
  title: "Dev Sahay — Electrical Engineering Student",
  description:
    "Personal site and engineering portfolio of Dev Sahay, an Electrical Engineering student at Oregon Tech's Portland Metro campus.",
  siteUrl: "https://www.devsahay.com/",
  language: "en",
  locale: "en_US",
  dateLocale: "en-US",
  socialImage: "/og-image.png",
  email: "hello@devsahay.com",
  /** The call to action in the header, the menu and the footer. */
  action: { label: "Open to EE internships & collaborations", href: "/contact/" },
  /** The short line beside the status dot in the header and hero. Leave empty to hide both. */
  availability: "Booking projects for February 2027",
  /** The contact form. It stays disabled until `enabled` is true and `action` is set. */
  contact: {
    enabled: false,
    action: "",
    method: "post",
  },
  studios: [
    
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Behance", href: "#" },
    { label: "Dribbble", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "Work", href: "/work/" },
  { label: "Services", href: "/services/" },
  { label: "Studio", href: "/studio/" },
  { label: "Journal", href: "/journal/" },
  { label: "Contact", href: "/contact/" },
];

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export const footerNavigation: NavColumn[] = [
  {
    title: "Studio",
    links: [
      { label: "Work", href: "/work/" },
      { label: "Studio", href: "/studio/" },
      { label: "Journal", href: "/journal/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Services",
    links: services.map((service) => ({ label: service.title, href: `/services/#${service.key}` })),
  },
];

/** The small links under the footer. */
export const legalNavigation: NavLink[] = [
  { label: "Privacy", href: "/legal/privacy/" },
  { label: "Terms", href: "/legal/terms/" },
];
