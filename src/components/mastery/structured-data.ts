import type { CollectionEntry } from "astro:content";
import { SITE } from "@/site-meta";
import type { FaqItem } from "./faq";

type Plan = CollectionEntry<"pricing">["data"][number];

const MASTERY_URL = `${SITE.url}/mastery`;
const GOOGLE_REVIEWS = { ratingValue: 5, reviewCount: 30 };

const intervalLabel: Record<string, string> = {
  year: "yearly",
  month: "monthly",
  once: "lifetime",
};

const returnPolicy = (interval: Plan["interval"]) => ({
  "@type": "MerchantReturnPolicy",
  applicableCountry: "NL",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: interval === "month" ? 7 : 30,
  returnFees: "https://schema.org/FreeReturn",
  refundType: "https://schema.org/FullRefund",
});

const offer = (plan: Plan) =>
  plan.prices.map((price) => ({
    "@type": "Offer",
    name: `${plan.name} (${intervalLabel[plan.interval ?? "once"]})`,
    price: price.amount,
    priceCurrency: price.currency.toUpperCase(),
    availability: "https://schema.org/InStock",
    url: plan.payment_link,
    hasMerchantReturnPolicy: returnPolicy(plan.interval),
  }));

const faqPage = (faq: FaqItem[]) => ({
  "@type": "FAQPage",
  "@id": `${MASTERY_URL}#faq`,
  url: MASTERY_URL,
  mainEntity: faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

const product = ({
  description,
  image,
  plans,
}: {
  description: string;
  image: string;
  plans: Plan[];
}) => ({
  "@type": "Product",
  "@id": MASTERY_URL,
  name: "Software Design Mastery",
  description,
  image,
  url: MASTERY_URL,
  brand: { "@type": "Brand", name: SITE.author },
  aggregateRating: {
    "@type": "AggregateRating",
    ...GOOGLE_REVIEWS,
    bestRating: 5,
  },
  offers: plans.filter((plan) => !plan.unavailable).flatMap(offer),
});

export const masteryStructuredData = ({
  description,
  image,
  plans,
  faq,
}: {
  description: string;
  image: string;
  plans: Plan[];
  faq: FaqItem[];
}) => ({
  "@context": "https://schema.org",
  "@graph": [product({ description, image, plans }), faqPage(faq)],
});
