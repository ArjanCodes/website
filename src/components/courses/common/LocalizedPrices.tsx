import { createMemo, createResource, Show } from "solid-js";
import {
  formatPrice,
  getCurrencyRates,
  getUserData,
  localizePrices,
  type Price,
} from "./localized-pricing";

type Props = {
  prices: Price[];
  period?: string;
};

export default function LocalizedPrices(props: Props) {
  const [userData] = createResource(getUserData);
  const [currencyRates] = createResource(getCurrencyRates);

  const localized = createMemo(() => {
    const user = userData();
    const rates = currencyRates();
    if (!user || !rates) return { main: props.prices[0] };
    return localizePrices(props.prices, user, rates);
  });

  const locale = () => userData()?.locale || "en-US";

  return (
    <div>
      <Show
        when={!userData.loading && !currencyRates.loading}
        fallback={
          <div>
            <div class="bg-card mx-auto h-10 w-1/2 animate-pulse rounded-lg"></div>
            <div class="bg-card mx-auto mt-1 h-7 w-1/3 animate-pulse rounded-lg"></div>
          </div>
        }
      >
        <h5 class="text-center text-4xl font-bold">
          {formatPrice(localized().main, locale())}
          {props.period && (
            <span class="text-muted-foreground ml-1 text-lg font-normal">
              {props.period}
            </span>
          )}
        </h5>
        {localized().estimated && (
          <h6 class="text-muted-foreground mt-1 text-center text-lg font-normal">
            ~ {formatPrice(localized().estimated!, locale())}
          </h6>
        )}
      </Show>
    </div>
  );
}
