// Pure campaign checks and timing, with no runtime `astro:content` import,
// so `node --test` can run them without a build.
import type { CollectionEntry } from "astro:content";
import { TZDate } from "@date-fns/tz";
import type { Campaign } from "./active.ts";

const CAMPAIGN_START = { timeZone: "Europe/Amsterdam", hour: 9 };
const CAMPAIGN_END = { timeZone: "America/Los_Angeles", hour: 0 };

type CampaignEntry = Pick<CollectionEntry<"campaigns">, "id" | "data">;

const instant = (
  date: string,
  { timeZone, hour }: { timeZone: string; hour: number },
  dayOffset = 0,
) => {
  const [year, month, day] = date.split("-").map(Number);
  const zoned = new TZDate(year, month - 1, day + dayOffset, hour, 0, timeZone);
  return new Date(zoned.getTime()).toISOString();
};

/**
 * Checks the campaigns against the regular EUR prices (by pricing id) and
 * each other, then returns the ones that haven't ended at `now`, by start.
 */
export const scheduleCampaigns = (
  entries: CampaignEntry[],
  regular: Map<string, number | undefined>,
  now: Date,
): Campaign[] => {
  const campaigns = entries.map(({ id, data }) => {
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
  });

  const live = (campaign: Campaign) =>
    !campaign.endsAt || campaign.endsAt > now.toISOString();

  if (campaigns.length <= 1) return campaigns.filter(live);

  const scheduled = campaigns
    .map((campaign) => {
      if (!campaign.startsAt || !campaign.endsAt) {
        throw new Error(
          `Campaign "${campaign.id}" has no start or end date, so it must be the only campaign.`,
        );
      }
      return {
        ...campaign,
        startsAt: campaign.startsAt,
        endsAt: campaign.endsAt,
      };
    })
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

  scheduled.forEach((campaign, index) => {
    const next = scheduled[index + 1];
    if (next && next.startsAt < campaign.endsAt) {
      throw new Error(
        `Campaign "${campaign.id}" overlaps with campaign "${next.id}".`,
      );
    }
  });

  return scheduled.filter(live);
};
