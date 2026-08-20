import { createEffect, createResource, createSignal, Show } from "solid-js";
import {
  currencyLookup,
  euCountries,
  localeLookup,
  currenciesWithDollarSign,
} from "@/consts";
import { applyDiscount } from "@/lib/pricing";

type Price = {
  amount: number;
  currency: string;
};

type Props = {
  prices: Price[];
  period?: string;
  discountPercent?: number;
};

const CURRENCY_API_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const FALLBACK_CURRENCY_API_URL =
  "https://latest.currency-api.pages.dev/v1/currencies/eur.json";
const LOCATION_API_URL = "https://ipapi.co/json";

const formatPrice = (price: Price, locale: string): string => {
  const localeWithFallback =
    [...localeLookup.values()].find((l) => l === locale) || "en-US";

  const formatter = new Intl.NumberFormat(localeWithFallback, {
    style: "currency",
    currency: [...currencyLookup.values()].find((v) => v === price.currency)
      ? price.currency
      : "USD",
    minimumFractionDigits: price.amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });

  const parts = formatter.formatToParts(price.amount);

  const formattedPrice = formatter.format(price.amount);

  if (currenciesWithDollarSign.has(price.currency)) {
    return formattedPrice.replace(
      parts.find((part) => part.type === "currency")!.value,
      currenciesWithDollarSign.get(price.currency)!,
    );
  }

  return formattedPrice;
};

const fetchWithFallback = async (url: string, fallbackUrl: string) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Primary API failed. Trying fallback...");
    return response.json();
  } catch (error) {
    return fetch(fallbackUrl).then((response) => response.json());
  }
};

const getCurrencyRates = async () => {
  const now = new Date().getTime();
  const storedData = localStorage.getItem("currencyRates");
  if (storedData) {
    const { timestamp, rates } = JSON.parse(storedData);
    if (now - timestamp < 24 * 60 * 60 * 1000) {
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
      timestamp: now,
      rates,
    }),
  );
  return rates;
};

const getUserData = async (): Promise<{
  country: string;
  currency: string;
  locale: string;
}> => {
  const storedCountry = localStorage.getItem("country_code");
  const storedCurrency = localStorage.getItem("currency");
  const storedLocale = localStorage.getItem("locale");

  if (
    storedCountry &&
    storedCurrency &&
    storedLocale &&
    currencyLookup.get(storedCountry) === storedCurrency &&
    localeLookup.get(storedCountry) === storedLocale
  ) {
    return {
      country: storedCountry,
      currency: storedCurrency!,
      locale: storedLocale!,
    };
  }

  try {
    const { country_code } = await fetch(LOCATION_API_URL).then((res) =>
      res.json(),
    );
    const currency = currencyLookup.get(country_code) || "USD";
    const locale = localeLookup.get(country_code) || "en-US";

    localStorage.setItem("country_code", country_code);
    localStorage.setItem("currency", currency);
    localStorage.setItem("locale", locale);

    return { country: country_code, currency, locale };
  } catch (error) {
    return { country: "US", currency: "usd", locale: "en-US" };
  }
};

export default function LocalizedPrices(props: Props) {
  const [userData] = createResource(getUserData);
  const [currencyRates] = createResource(getCurrencyRates);

  const discounted = (price: Price): Price =>
    props.discountPercent
      ? { ...price, amount: applyDiscount(price.amount, props.discountPercent) }
      : price;

  const [prices, setPrices] = createSignal<{ main: Price; estimated?: Price }>({
    main: props.prices[0],
  });

  createEffect(() => {
    if (!userData() || !currencyRates()) return;

    const { country, currency } = userData()!;
    const rates = currencyRates();

    const mainCurrency =
      euCountries.has(country) && rates[currency.toLowerCase()] ? "eur" : "usd";
    const mainPrice =
      props.prices.find((p) => p.currency === mainCurrency) || props.prices[0];

    const estimatedPrice = {
      amount: Math.round(
        props.prices.find((p) => p.currency === "eur")?.amount! *
          (rates[currency.toLowerCase()] || 0) *
          1.02,
      ),
      currency,
    };

    setPrices({
      main: mainPrice,
      estimated:
        estimatedPrice.currency !== mainPrice.currency &&
        estimatedPrice.amount > 0
          ? estimatedPrice
          : undefined,
    });
  });

  return (
    <div class="relative">
      <Show
        when={!userData.loading && !currencyRates.loading}
        fallback={
          <div>
            {/* Create skeleton */}
            <div class="bg-card mx-auto h-10 w-1/2 animate-pulse rounded-lg"></div>
            <div class="bg-card mx-auto mt-1 h-7 w-1/3 animate-pulse rounded-lg"></div>
          </div>
        }
      >
        {props.discountPercent && (
          <p class="text-muted-foreground absolute inset-x-0 bottom-full text-center text-sm leading-tight line-through">
            {formatPrice(prices().main, userData()?.locale || "en-US")}
          </p>
        )}
        <h5 class="text-center text-4xl font-bold">
          {formatPrice(
            discounted(prices().main),
            userData()?.locale || "en-US",
          )}
          {props.period && (
            <span class="text-muted-foreground ml-1 text-lg font-normal">
              {props.period}
            </span>
          )}
        </h5>
        {prices().estimated && (
          <h6 class="text-muted-foreground mt-1 text-center text-lg font-normal">
            ~{" "}
            {formatPrice(
              discounted(prices().estimated!),
              userData()?.locale || "en-US",
            )}
          </h6>
        )}
      </Show>
    </div>
  );
}
