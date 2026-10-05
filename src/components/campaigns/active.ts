export type Campaign = {
  id: string;
  startsAt: string;
  endsAt: string;
  banner: string;
  href: string;
  salePrices: Record<string, number>;
};

export const isWithin = (
  window: { startsAt: string; endsAt: string },
  now: Date,
) => now >= new Date(window.startsAt) && now < new Date(window.endsAt);

export const activeCampaign = (campaigns: Campaign[], now: Date) =>
  campaigns.find((campaign) => isWithin(campaign, now));
