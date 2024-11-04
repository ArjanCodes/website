import { createEffect, createSignal, onMount } from "solid-js";
import { Link } from "./Link";
import { set } from "date-fns";

type Props = {
  stripeProductId: string;
};

async function productFetcher(stripeProductId: string) {
  const response = await fetch(
    `http://localhost:8080/?secret=${import.meta.env.PUBLIC_RETRIEVE_B2C_PRODUCT_SECRET}&stripe_product_id=${stripeProductId}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

export const PricingCard = (props: Props) => {
  const { stripeProductId } = props;

  const [product, setProduct] = createSignal<null | {
    name: string;
    heading: string;
    prices: {
      amount: number;
      currency: string;
      payment_link: string;
    }[];
    features: string[];
    payment_link: string;
    mostPopular: boolean;
  }>(null);

  const [price, setPrice] = createSignal<
    | undefined
    | {
        amount: number;
        currency: string;
        payment_link: string;
      }
  >(undefined);

  const [estimatedPrice, setEstimatedPrice] = createSignal<
    undefined | { amount: number; currency: string }
  >(undefined);

  const [firstFeature, setFirstFeature] = createSignal<string | undefined>(
    undefined,
  );

  onMount(() => {
    productFetcher(stripeProductId)
      .then((p) => {
        setProduct(p);
      })
      .catch(console.error);
  });

  createEffect(() => {
    if (!product()) {
      return;
    }

    const everythingIn = product()?.features[0].includes("Everything in");

    setFirstFeature(everythingIn ? product()?.features[0] : undefined);

    if (everythingIn) {
      product()?.features.shift();
    }

    const prices = product()?.prices || [];

    if (prices.length === 1) {
      setPrice({
        amount: prices[0].amount,
        currency: prices[0].currency,
        payment_link: prices[0].payment_link,
      });
      return;
    }

    for (const price of product()?.prices || []) {
      if (price.currency === "eur") {
        setPrice({
          amount: price.amount,
          currency: price.currency,
          payment_link: price.payment_link,
        });
      }

      if (price.currency !== "eur" && price.currency !== "usd") {
        setEstimatedPrice({
          amount: price.amount,
          currency: price.currency,
          payment_link: price.payment_link,
        });
      }
    }
  }, [product()]);

  return (
    <div class="h-full w-full rounded-md bg-white p-4 text-primary-light sm:p-8">
      <div class="mx-auto flex h-full w-full flex-col">
        <div class="space-y-2 lg:min-h-36">
          <h4 class="text-center text-2xl font-bold uppercase text-secondary-dark">
            {product()?.name}
          </h4>

          <div>
            <h5 class="text-center text-4xl font-bold">
              {price()?.currency.toLocaleUpperCase()} {price()?.amount}
            </h5>
            <h6 class="mt-1 text-center text-lg font-normal">
              ~ {estimatedPrice()?.currency.toLocaleUpperCase()}{" "}
              {estimatedPrice()?.amount}
            </h6>
          </div>

          <h6 class="text-center text-base font-normal">
            {product()?.heading}
          </h6>
        </div>
        <div class="mb-8 mt-4 flex w-full flex-col space-y-2 self-center font-semibold">
          <p class="text-left text-lg italic">{firstFeature() || null}</p>
          <ul class="list-checkmark list-inside space-y-2 text-lg">
            {(product()?.features || []).map((feature) => (
              <li class="flex items-start gap-1">
                <p class="text-pretty">{feature}</p>
              </li>
            ))}
          </ul>
        </div>
        <div class="mt-auto space-y-4">
          <Link
            class="w-full"
            href={price()?.payment_link || ""}
            text="Buy now"
            variant={product()?.mostPopular ? "contained" : "outlined"}
          />
        </div>
      </div>
    </div>
  );
};
