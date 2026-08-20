export const applyDiscount = (amount: number, discountPercent: number) =>
  Math.round(amount * (1 - discountPercent / 100));
