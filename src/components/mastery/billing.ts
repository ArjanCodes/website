export type BillingInterval = "month" | "year";

const EVENT = "billing-change";

declare global {
  interface DocumentEventMap {
    [EVENT]: CustomEvent<BillingInterval>;
  }
}

export const dispatchBillingChange = (interval: BillingInterval) =>
  document.dispatchEvent(new CustomEvent(EVENT, { detail: interval }));

export const onBillingChange = (handler: (interval: BillingInterval) => void) =>
  document.addEventListener(EVENT, (event) => handler(event.detail));
