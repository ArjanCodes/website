import { currencyLookup, localeLookup } from "@/consts";
import { createSignal, createEffect, createResource, Show } from "solid-js";

type Price = {
  amount: number;
  currency: string;
};

type Props = {
  prices: Price[];
};

const formatPrice = (price: Price, locale?: string): string | undefined => {
  if (!price) return undefined;

  const formatter = new Intl.NumberFormat(locale || "en-US", {
    style: "currency",
    currency: price.currency,
  });
  return formatter
    .format(price.amount)
    .replace(/(\.00|,00)/, "")
    .replace(/^\$/, price.currency === "usd" ? "US$" : "$");
};

const currencyUrl =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const fallbackCurrencyUrl =
  "https://latest.currency-api.pages.dev/v1/currencies/eur.json";

const getCurrencyRates = async (): Promise<any> => {
  try {
    const response = await fetch(currencyUrl);
    if (!response.ok) {
      throw new Error("Primary currency API failed. Trying fallback...");
    }
    return response.json();
  } catch (error) {
    console.error(error);
    return fetch(fallbackCurrencyUrl).then((response) => response.json());
  }
};

const getUserLocation = async (): Promise<string> => {
  try {
    if (localStorage.getItem("country_code")) {
      return localStorage.getItem("country_code")!;
    }
    const response = await fetch("https://ipapi.co/json");
    const data = await response.json();
    // Store country code in local storage for future use
    localStorage.setItem("country_code", data.country_code);
    return data.country_code;
  } catch (error) {
    console.error("Error fetching user location:", error);
    return "US"; // Default to US if location fetch fails
  }
};

export default function LocalizedPrices(props: Props) {
  const [userLocale, setUserLocale] = createSignal("en-US");

  const [location] = createResource(getUserLocation);
  const [currencyRates] = createResource(getCurrencyRates);

  const [mainPrice, setMainPrice] = createSignal<Price | undefined>();
  const [estimatedPrice, setEstimatedPrice] = createSignal<Price | undefined>();

  createEffect(() => {
    if (location() && currencyRates()) {
      const userCountry = location() || "US";
      const rates = currencyRates() || { eur: {} };
      setUserLocale(
        localeLookup.get(userCountry) || navigator.language || "en-US",
      );

      if (
        userCountry === "US" ||
        !rates.eur[userLocale().split("-")[0].toLowerCase()]
      ) {
        // User is not in Europe or currency not available, show USD
        const usdPrice =
          props.prices.find((p) => p.currency === "usd") || props.prices[0];
        setMainPrice(usdPrice);
        const euroPrice = props.prices.find((p) => p.currency === "eur");
        const localPrice =
          rates.eur[currencyLookup.get(userCountry)!] *
          euroPrice?.amount! *
          1.02;
        setEstimatedPrice({
          amount: localPrice,
          currency: currencyLookup.get(userCountry) || "USD",
        });
      } else {
        // User is in Europe, show EUR and estimate in local currency
        const eurPrice =
          props.prices.find((p) => p.currency === "eur") || props.prices[0];
        setMainPrice(eurPrice);
        const localCurrency = userLocale().split("-")[0].toLowerCase();
        const exchangeRate = rates.eur[localCurrency];
        setEstimatedPrice({
          amount: eurPrice.amount * exchangeRate,
          currency: localCurrency,
        });
      }
    }
  });

  return (
    <div>
      <Show
        when={!location.loading && !currencyRates.loading}
        fallback={<p>Loading...</p>}
      >
        <h5 class="text-center text-4xl font-bold">
          {mainPrice() && formatPrice(mainPrice()!, userLocale())}
        </h5>
        <h6 class="mt-1 text-center text-lg font-normal">
          {estimatedPrice() &&
            mainPrice()?.currency !== estimatedPrice()?.currency &&
            formatPrice(estimatedPrice()!, userLocale())}
        </h6>
      </Show>
    </div>
  );
}
