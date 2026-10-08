type FooterLink = { title: string; href: string };

export const linkGroups: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Learn",
    links: [
      { title: "Software Design Mastery", href: "/mastery" },
      { title: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "Company",
    links: [
      { title: "About", href: "/about" },
      { title: "Culture", href: "/culture" },
      { title: "Merchandise", href: "https://shop.arjancodes.com" },
    ],
  },
];

export const legalLinks: FooterLink[] = [
  { title: "Privacy Policy", href: "/legal/privacy" },
  { title: "Terms and Conditions", href: "/legal/tc" },
];

export const newsletterCopy = {
  heading: "The Friday Loop",
  href: "/newsletter",
  sentence:
    "My weekly recap of the most important Python news, updates from the channel, and a heads-up on new courses and limited offers.",
};

export const labelClass =
  "m-0 font-semibold text-foreground text-sm uppercase leading-5 tracking-wide";

export const legalLinkClass =
  "rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 motion-reduce:transition-none dark:hover:text-white";

export const linkClass =
  "rounded-sm text-muted-foreground text-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 motion-reduce:transition-none dark:hover:text-white";
