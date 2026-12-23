// Company details, navigation and social links used on every page.

export const site = {
  name: "Arion Media Corp",
  tagline: "Welcome to The Arion Media Corp, where creativity meets impact",
  description:
    "Arion Media Corp is a hybrid branding and ad film maker in Coimbatore. We use strategy and design to bring brands to life.",
};

export const contact = {
  address:
    "4th Floor, Sai Akshayam, 282/2, Marudhamalai Rd, Mullai Nagar, Coimbatore, Tamil Nadu 641041",
  email: "hello@arionmediacorp.com",
  sales: [
    { label: "+91 86083 66006", href: "tel:+918608366006" },
    { label: "+91 99528 28633", href: "tel:+919952828633" },
  ],
  careers: [
    { label: "+91 78268 16006", href: "tel:+917826816006" },
    { label: "+91 78249 66006", href: "tel:+917824966006" },
  ],
  office: { label: "+91 86081 66006", href: "tel:+918608166006" },
};

// icon: matches a brand icon in shared/ui/SocialIcon.jsx
export const socials = [
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/arionmediacorp/" },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/arionmediacorp/" },
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/company/arion-media-corp/",
  },
  {
    name: "YouTube",
    icon: "youtube",
    href: "https://www.youtube.com/channel/UCyoQCxml-D9JXFI_EDPXlig",
  },
  { name: "X", icon: "x", href: "https://twitter.com/arionmediacorp" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
