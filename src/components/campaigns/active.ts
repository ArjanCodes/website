export type Campaign = {
  id: string;
  startsAt?: string;
  endsAt?: string;
  banner: string;
  cta: string;
  href: string;
  label?: string;
  countdown: boolean;
  confetti: boolean;
  salePrices: Record<string, number>;
};

export const isWithin = (
  window: { startsAt?: string; endsAt?: string },
  now: Date,
) =>
  (!window.startsAt || now >= new Date(window.startsAt)) &&
  (!window.endsAt || now < new Date(window.endsAt));

export const activeCampaign = (campaigns: Campaign[], now: Date) =>
  campaigns.find((campaign) => isWithin(campaign, now));
