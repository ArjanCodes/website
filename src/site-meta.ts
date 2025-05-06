import ogImage from "@/assets/images/meta/og.jpeg";

export const SITE = {
  title: "ArjanCodes | Become a better software developer",
  description:
    "I'm Arjan Egges, a software developer and educator with a passion for building beautiful, efficient, and reliable software.",
  description_short:
    "I'm Arjan Egges, a software developer and educator with a passion for building beautiful, efficient, and reliable software.",
  url: "https://arjancodes.com",
  author: "ArjanCodes",
  keywords: [],
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: "en-US",
    "@id": SITE.url,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: {
      "@type": "WebSite",
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
    },
  },
};

export const OG = {
  locale: "en_US",
  type: "website",
  url: SITE.url,
  title: SITE.title,
  description: SITE.description,
  image: ogImage,
};
