import {
  currenciesWithDollarSign,
  currencyLookup,
  euCountries,
  localeLookup,
} from "@/consts";

export type Price = {
  amount: number;
  currency: string;
};

export type UserData = {
  country: string;
  currency: string;
  locale: string;
};

export type CurrencyRates = Record<string, number>;

const CURRENCY_API_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const FALLBACK_CURRENCY_API_URL =
  "https://latest.currency-api.pages.dev/v1/currencies/eur.json";
const LOCATION_API_URL = "https://ipapi.co/json";

const knownLocales = new Set(localeLookup.values());
const knownCurrencies = new Set(currencyLookup.values());

export const resolveLocale = (locale: string) =>
  knownLocales.has(locale) ? locale : "en-US";

export const resolveCurrency = (currency: string) =>
  knownCurrencies.has(currency) ? currency : "USD";

export const currencySymbolOverride = (currency: string) =>
  currenciesWithDollarSign.get(currency);

export const fractionDigits = (amount: number) => ({
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  maximumFractionDigits: 2,
});

export const formatPrice = (price: Price, locale: string) => {
  const formatter = new Intl.NumberFormat(resolveLocale(locale), {
    style: "currency",
    currency: resolveCurrency(price.currency),
    ...fractionDigits(price.amount),
  });
  const override = currencySymbolOverride(price.currency);
  if (!override) return formatter.format(price.amount);

  const symbol = formatter
    .formatToParts(price.amount)
    .find((part) => part.type === "currency")!.value;
  return formatter.format(price.amount).replace(symbol, override);
};

const fetchRates = async (url: string): Promise<CurrencyRates> => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Currency API failed: ${response.status}`);
  const { eur: rates } = await response.json();
  if (!rates) throw new Error("Currency API returned no EUR rates");
  return rates;
};

export const getCurrencyRates = async (): Promise<CurrencyRates> => {
  const now = Date.now();
  const storedData = localStorage.getItem("currencyRates");
  if (storedData) {
    const { timestamp, rates } = JSON.parse(storedData);
    if (rates && now - timestamp < 24 * 60 * 60 * 1000) return rates;
  }

  try {
    const rates = await fetchRates(CURRENCY_API_URL).catch(() =>
      fetchRates(FALLBACK_CURRENCY_API_URL),
    );
    localStorage.setItem(
      "currencyRates",
      JSON.stringify({ timestamp: now, rates }),
    );
    return rates;
  } catch {
    return {};
  }
};

export const getUserData = async (): Promise<UserData> => {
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
      currency: storedCurrency,
      locale: storedLocale,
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
  } catch {
    return { country: "US", currency: "usd", locale: "en-US" };
  }
};

export const localizePrices = (
  prices: Price[],
  { country, currency }: UserData,
  rates: CurrencyRates,
): { main: Price; estimated?: Price } => {
  const rate = rates[currency.toLowerCase()] || 0;
  const mainCurrency = euCountries.has(country) && rate ? "eur" : "usd";
  const main = prices.find((p) => p.currency === mainCurrency) || prices[0];
  const eurAmount = prices.find((p) => p.currency === "eur")?.amount ?? 0;
  const estimated = {
    amount: Math.round(eurAmount * rate * 1.02),
    currency,
  };

  return {
    main,
    estimated:
      estimated.currency !== main.currency && estimated.amount > 0
        ? estimated
        : undefined,
  };
};
