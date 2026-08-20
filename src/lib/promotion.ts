import { z } from "zod";
import promotionConfig from "@/config/mastery-promotion.json";

const promotionSchema = z.object({
  active: z.boolean().optional(),
  showBanner: z.boolean().optional(),
  startsAt: z.string(),
  endsAt: z.string(),
  couponCode: z.string(),
  discountPercent: z.number().min(0).max(100),
  offerIds: z.array(z.string()),
});

export type Promotion = z.infer<typeof promotionSchema>;

const isWithinWindow = (promotion: Promotion, now: Date) =>
  now >= new Date(promotion.startsAt) && now <= new Date(promotion.endsAt);

const resolvePromotion = (
  promotion: Promotion,
  now: Date,
): Promotion | null => {
  if (promotion.active === false) return null;
  if (promotion.active === true) return promotion;
  return isWithinWindow(promotion, now) ? promotion : null;
};

export const activePromotion = resolvePromotion(
  promotionSchema.parse(promotionConfig),
  new Date(),
);

export const promotionAppliesTo = (promotion: Promotion, offerId: string) =>
  promotion.offerIds.includes(offerId);

export const withCoupon = (paymentLink: string, couponCode: string) => {
  const separator = paymentLink.includes("?") ? "&" : "?";
  return `${paymentLink}${separator}coupon_code=${couponCode}`;
};
