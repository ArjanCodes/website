import { getImage } from "astro:assets";
import ogImage from "@/assets/images/meta/og.jpeg";

export const SITE = {
  title: "ArjanCodes | Become a better software developer",
  description:
    "I'm Arjan Egges, a software developer and educator. I teach developers to design software that stays easy to change, including when an AI agent writes the code.",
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
};

/** The share image at Open Graph size (1200×600 JPEG), as an absolute URL. */
export const socialImageUrl = async (origin: string) => {
  const { src } = await getImage({
    src: ogImage,
    width: 1200,
    height: 600,
    format: "jpg",
  });
  return origin + src;
};
