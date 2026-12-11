/**
 * Marketing navigation shared by the public header (LayoutClient) and the footer.
 * Every href here must point to a page or homepage anchor that exists.
 */

export const CTA_HREF = "/register";
export const LOGIN_HREF = "/login";
export const CONTACT_HREF = "/contact";

export const headerLinks = [
  { label: "Features", href: "/#features" },
  { label: "Compare", href: "/compare" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Who it's for", href: "/#industries" },
      { label: "Pricing", href: "/pricing" },
      { label: "Get started free", href: "/register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Setup services", href: "/pricing#services" },
      { label: "Contact", href: "/contact" },
      { label: "Log in", href: "/login" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Teamlypro vs others", href: "/compare" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];
