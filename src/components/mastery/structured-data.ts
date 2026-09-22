import type { CollectionEntry } from "astro:content";
import { SITE } from "@/site-meta";

type Plan = CollectionEntry<"pricing">["data"][number];

const MASTERY_URL = `${SITE.url}/mastery`;
const GUARANTEE_DAYS = 30;
const GOOGLE_REVIEWS = { ratingValue: 5, reviewCount: 30 };

const intervalLabel: Record<string, string> = {
  year: "yearly",
  month: "monthly",
  once: "lifetime",
};

const returnPolicy = (interval: Plan["interval"]) =>
  interval === "month"
    ? {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "NL",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      }
    : {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "NL",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: GUARANTEE_DAYS,
        returnFees: "https://schema.org/FreeReturn",
        refundType: "https://schema.org/FullRefund",
      };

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

export const masteryStructuredData = ({
  description,
  image,
  plans,
}: {
  description: string;
  image: string;
  plans: Plan[];
}) => ({
  "@context": "https://schema.org",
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
