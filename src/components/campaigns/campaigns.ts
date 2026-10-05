import { getCollection } from "astro:content";
import { TZDate } from "@date-fns/tz";
import type { Campaign } from "@/components/campaigns/active";

export const CAMPAIGN_START = { timeZone: "Europe/Amsterdam", hour: 10 };
export const CAMPAIGN_END = { timeZone: "America/Los_Angeles", hour: 0 };

const ALWAYS = "0000-01-01T00:00:00.000Z";
const FOREVER = "9999-12-31T00:00:00.000Z";

const instant = (
  date: string,
  { timeZone, hour }: { timeZone: string; hour: number },
  dayOffset = 0,
) => {
  const [year, month, day] = date.split("-").map(Number);
  const zoned = new TZDate(year, month - 1, day + dayOffset, hour, 0, timeZone);
  return new Date(zoned.getTime()).toISOString();
};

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

  const campaigns = entries
    .map(({ id, data }) => {
      for (const [offerId, amount] of Object.entries(data.salePrices)) {
        const regularAmount = regular.get(offerId);
        if (regularAmount === undefined) {
          throw new Error(
            `Campaign "${id}" has a sale price for unknown pricing id "${offerId}".`,
          );
        }
        if (amount >= regularAmount) {
          throw new Error(
            `Campaign "${id}" sale price ${amount} for "${offerId}" must be lower than the regular EUR price ${regularAmount}.`,
          );
        }
      }

      if (data.countdown && !data.end) {
        throw new Error(
          `Campaign "${id}" shows a countdown but has no end date.`,
        );
      }

      const campaign: Campaign = {
        id,
        startsAt: data.start && instant(data.start, CAMPAIGN_START),
        endsAt: data.end && instant(data.end, CAMPAIGN_END, 1),
        banner: data.banner,
        cta: data.cta,
        href: data.href,
        label: data.label,
        countdown: data.countdown,
        confetti: data.confetti,
        salePrices: data.salePrices,
      };

      if (
        campaign.startsAt &&
        campaign.endsAt &&
        campaign.endsAt <= campaign.startsAt
      ) {
        throw new Error(`Campaign "${id}" must end after it starts.`);
      }

      return campaign;
    })
    .sort((a, b) => (a.startsAt ?? ALWAYS).localeCompare(b.startsAt ?? ALWAYS));

  campaigns.forEach((campaign, index) => {
    const next = campaigns[index + 1];
    if (next && (next.startsAt ?? ALWAYS) < (campaign.endsAt ?? FOREVER)) {
      throw new Error(
        `Campaign "${campaign.id}" overlaps with campaign "${next.id}".`,
      );
    }
  });

  const now = new Date().toISOString();
  return campaigns.filter((campaign) => (campaign.endsAt ?? FOREVER) > now);
};
