import { getCollection } from "astro:content";
import type { Campaign } from "@/components/campaigns/active";
import { scheduleCampaigns } from "@/components/campaigns/schedule";

const regularPrices = async () => {
  const pricing = await getCollection("pricing");
  return new Map(
    pricing
      .flatMap((entry) => entry.data)
      .map((offer) => [
        offer.id,
        offer.prices.find((price) => price.currency === "eur")?.amount,
      ]),
  );
};

export const getCampaigns = async (): Promise<Campaign[]> => {
  const [entries, regular] = await Promise.all([
    getCollection("campaigns"),
    regularPrices(),
  ]);
  return scheduleCampaigns(entries, regular, new Date());
};
