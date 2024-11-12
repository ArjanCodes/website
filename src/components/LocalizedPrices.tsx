import { createEffect, createResource, createSignal, Show } from "solid-js";
import { currencyLookup, euCountries, localeLookup } from "@/consts";

type Price = {
  amount: number;
  currency: string;
};

type Props = {
  prices: Price[];
};

const CURRENCY_API_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const FALLBACK_CURRENCY_API_URL =
  "https://latest.currency-api.pages.dev/v1/currencies/eur.json";
const LOCATION_API_URL = "https://ipapi.co/json";

const formatPrice = (price: Price, locale: string): string => {
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: price.currency,
  });
  return formatter
    .format(price.amount)
    .replace(/(\.00|,00)/, "")
    .replace(/^\$/, price.currency === "usd" ? "US$" : "$");
};

const fetchWithFallback = async (url: string, fallbackUrl: string) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Primary API failed. Trying fallback...");
    return response.json();
  } catch (error) {
    console.error(error);
    return fetch(fallbackUrl).then((response) => response.json());
  }
};

const getCurrencyRates = async () => {
  const now = new Date();
  const storedData = localStorage.getItem("currencyRates");
  if (storedData) {
    const { timestamp, rates } = JSON.parse(storedData);
    if (now.getTime() - timestamp < 24 * 60 * 60 * 1000) {
      return rates;
    }
  }

  const { eur: rates } = await fetchWithFallback(
    CURRENCY_API_URL,
    FALLBACK_CURRENCY_API_URL,
  );
  localStorage.setItem(
    "currencyRates",
    JSON.stringify({
      timestamp: now.getTime(),
      rates,
    }),
  );
  return rates;
};

const getUserLocation = async (): Promise<string> => {
  const storedCountryCode = localStorage.getItem("country_code");
  if (storedCountryCode) return storedCountryCode;

  try {
    const { country_code } = await fetch(LOCATION_API_URL).then((res) =>
      res.json(),
    );
    localStorage.setItem("country_code", country_code);
    return country_code;
  } catch (error) {
    console.error("Error fetching user location:", error);
    return "US";
  }
};

const getCurrency = (country: string): string => {
  const storedCurrency = localStorage.getItem("currency");
  if (storedCurrency) return storedCurrency;

  const currency = currencyLookup.get(country) || "USD";
  localStorage.setItem("currency", currency);
  return currency;
};

export default function LocalizedPrices(props: Props) {
  const [location] = createResource(getUserLocation);
  const [currencyRates] = createResource(getCurrencyRates);

  const [prices, setPrices] = createSignal<{ main: Price; estimated?: Price }>({
    main: props.prices[0],
  });
  const [userLocale, setUserLocale] = createSignal("en-US");

  createEffect(() => {
    if (!location() || !currencyRates()) return;

    const userCountry = location();
    const userCurrency = getCurrency(userCountry!);

    setUserLocale(localeLookup.get(userCountry!) || "en-US");

    const isEuropean =
      euCountries.has(userCountry!) &&
      currencyRates()[userCurrency.toLowerCase()];
    const mainCurrency = isEuropean ? "eur" : "usd";
    const mainPrice =
      props.prices.find((p) => p.currency === mainCurrency) || props.prices[0];

    const estimatedPrice = isEuropean
      ? {
          amount:
            mainPrice.amount * currencyRates()[userCurrency.toLowerCase()],
          currency: userCurrency,
        }
      : {
          amount:
            props.prices.find((p) => p.currency === "eur")?.amount! *
            (currencyRates()[userCurrency.toLowerCase()] || 1) *
            1.02,
          currency: userCurrency,
        };

    setPrices({
      main: mainPrice,
      estimated:
        estimatedPrice.currency !== mainPrice.currency
          ? estimatedPrice
          : undefined,
    });
  });

  return (
    <div>
      <Show
        when={!location.loading && !currencyRates.loading}
        fallback={<p>Loading...</p>}
      >
        <h5 class="text-center text-4xl font-bold">
          {formatPrice(prices().main, userLocale())}
        </h5>
        {prices().estimated && (
          <h6 class="mt-1 text-center text-lg font-normal">
            {formatPrice(prices().estimated!, userLocale())}
          </h6>
        )}
      </Show>
    </div>
  );
}
