import ogImage from "@/assets/images/meta/og.jpeg";

export const SITE = {
  title: "ArjanCodes | Become a better software developer",
  description:
    "I'm Arjan Egges, a software developer and educator with a passion for building beautiful, efficient, and reliable software.",
  url: "https://www.arjancodes.com",
  author: "ArjanCodes",
};

export const SEO = {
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
  title: SITE.title,
  description: SITE.description,
  image: ogImage,
};
