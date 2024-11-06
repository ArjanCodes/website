import {
  createEffect,
  createResource,
  createSignal,
  Show,
  For,
} from "solid-js";
import { Link } from "./Link";

type Props = {
  stripeProductId: string;
};

type Price = {
  amount: number;
  currency: string;
};

type Product = {
  name: string;
  description: string;
  prices: Price[];
  features: string[];
  payment_link: string;
  highlight: boolean;
  locale: string;
};

async function productFetcher(stripeProductId: string): Promise<Product> {
  const response = await fetch(
    `https://europe-west1-arjancodes-gcp.cloudfunctions.net/retrieve_b2c_product?secret=${import.meta.env.PUBLIC_RETRIEVE_B2C_PRODUCT_SECRET}&stripe_product_id=${stripeProductId}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  const body = await response.json();
  return body;
}

function formatPrice(
  price: Price | undefined,
  locale?: string,
): string | undefined {
  if (!price) return undefined;

  const formatter = new Intl.NumberFormat(locale || "en-US", {
    style: "currency",
    currency: price.currency,
  });

  return formatter.format(price.amount).replace(".00", "").replace(",00", "");
}

export default function PricingCard(props: Props) {
  const [product] = createResource(() => props.stripeProductId, productFetcher);
  const [price, setPrice] = createSignal<string | undefined>();
  const [estimatedPrice, setEstimatedPrice] = createSignal<
    string | undefined
  >();
  const [firstFeature, setFirstFeature] = createSignal<string | undefined>();

  createEffect(() => {
    // Set the first feature to be the "Everything in" feature if it exists
    const features = product()?.features || [];
    const everythingIn = features[0]?.includes("Everything in");
    setFirstFeature(everythingIn ? features[0] : undefined);

    // Set the price and estimated price
    const prices = product()?.prices || [];

    const defaultPrice = formatPrice(
      prices.find((p) => p.currency === "eur" || p.currency === "usd"),
      product()?.locale,
    );
    const localPrice = formatPrice(
      prices.find((p) => p.currency !== "eur" && p.currency !== "usd"),
      product()?.locale,
    );
    setPrice(defaultPrice);
    setEstimatedPrice(localPrice);
  });

  return (
    <div class="h-full w-full rounded-md bg-white p-4 text-primary-light sm:p-8">
      <div class="mx-auto flex h-full w-full flex-col">
        <Show when={product()} fallback={<LoadingState />}>
          {(prod) => (
            <>
              <CardHeader
                name={prod().name}
                description={prod().description}
                price={price()}
                estimatedPrice={estimatedPrice()}
              />
              <CardContent
                firstFeature={firstFeature()}
                features={
                  firstFeature() ? prod().features.slice(1) : prod().features
                }
              />
              <CardFooter
                paymentLink={prod().payment_link}
                highlight={prod().highlight}
              />
            </>
          )}
        </Show>
      </div>
    </div>
  );
}

function CardHeader(props: {
  name: string;
  description: string;
  price?: string;
  estimatedPrice?: string;
}) {
  return (
    <div class="space-y-2 md:min-h-[172px]">
      <h4 class="text-center text-2xl font-bold uppercase text-secondary-dark">
        {props.name}
      </h4>
      <div>
        <h5 class="text-center text-4xl font-bold">{props.price}</h5>
        <Show when={props.estimatedPrice}>
          <h6 class="mt-1 text-center text-lg font-normal">
            ~ {props.estimatedPrice}
          </h6>
        </Show>
      </div>
      <h6 class="text-center text-base font-normal">{props.description}</h6>
    </div>
  );
}

function CardContent(props: { firstFeature?: string; features: string[] }) {
  return (
    <div class="mb-8 mt-4 flex w-full flex-col space-y-2 self-center font-semibold">
      <Show when={props.firstFeature}>
        <p class="text-left text-lg italic">{props.firstFeature}</p>
      </Show>
      <ul class="list-checkmark list-inside space-y-2 text-lg">
        <For each={props.features}>
          {(feature) => (
            <li class="flex items-start gap-1">
              <p class="text-pretty">{feature}</p>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

function CardFooter(props: { paymentLink: string; highlight?: boolean }) {
  return (
    <div class="mt-auto space-y-4">
      <Link
        class="w-full"
        href={props.paymentLink}
        text="Buy now"
        variant={props.highlight ? "contained" : "outlined"}
      />
    </div>
  );
}

function LoadingState() {
  return (
    //   Add skeleton card
    <div class="h-full w-full rounded-md bg-white p-4 text-primary-light sm:p-8">
      <div class="mx-auto flex h-full w-full flex-col">
        <div class="space-y-2 lg:min-h-36">
          <h4 class="text-center text-2xl font-bold uppercase text-secondary-dark">
            Loading...
          </h4>
          <div>
            <h5 class="text-center text-4xl font-bold">Loading...</h5>
            <h6 class="mt-1 text-center text-lg font-normal">~ Loading...</h6>
          </div>
          <h6 class="text-center text-base font-normal">Loading...</h6>
        </div>
        <div class="mb-8 mt-4 flex w-full flex-col space-y-2 self-center font-semibold">
          <p class="text-left text-lg italic">Loading...</p>
          <ul class="list-check list-inside space-y-2 text-lg">
            <li class="flex items-start gap-1">
              <p class="text-pretty">Loading...</p>
            </li>
            <li class="flex items-start gap-1">
              <p class="text-pretty">Loading...</p>
            </li>
            <li class="flex items-start gap-1">
              <p class="text-pretty">Loading...</p>
            </li>
            <li class="flex items-start gap-1">
              <p class="text-pretty">Loading...</p>
            </li>
          </ul>
        </div>
        <div class="mt-auto space-y-4">
          <button class="w-full rounded-md bg-primary-light px-4 py-2 text-white">
            Loading...
          </button>
        </div>
      </div>
    </div>
  );
}
