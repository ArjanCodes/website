type FooterLink = { title: string; href: string };

export const linkGroups: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Products",
    links: [
      { title: "Software Design Mastery", href: "/mastery" },
      { title: "Software Design Retreat", href: "/retreat" },
      { title: "For Teams", href: "/teams" },
    ],
  },
  {
    heading: "Free resources",
    links: [
      { title: "Software Design Guide", href: "/designguide" },
      { title: "Blog", href: "/blog" },
      { title: "YouTube channel", href: "https://www.youtube.com/arjancodes" },
    ],
  },
];

export const legalLinks: FooterLink[] = [
  { title: "About", href: "/about" },
  { title: "Merchandise", href: "https://shop.arjancodes.com" },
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
