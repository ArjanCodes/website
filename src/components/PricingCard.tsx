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
    `https://europe-west1-arjancodes-gcp.cloudfunctions.net/retrieve_b2c_product?id=${stripeProductId.replace("prod_", "")}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.PUBLIC_RETRIEVE_B2C_PRODUCT_SECRET}`,
      },
    },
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
  return formatter
    .format(price.amount)
    .replace(/(\.00|,00)$/, "")
    .replace(/^\$/, price.currency === "usd" ? "US$" : "$");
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
        <Show when={!product.loading || product()} fallback={<LoadingState />}>
          <CardHeader
            name={product()?.name!}
            description={product()?.description!}
            price={price()}
            estimatedPrice={estimatedPrice()}
          />
          <CardContent
            firstFeature={firstFeature()}
            features={
              firstFeature()
                ? product()?.features.slice(1)!
                : product()?.features!
            }
          />
          <CardFooter
            paymentLink={product()?.payment_link!}
            highlight={product()?.highlight}
          />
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
    <div class="h-full w-[300px] animate-pulse rounded-md bg-white p-4 text-primary-light sm:w-[340px] sm:p-8 xl:w-[372px]">
      <div class="mx-auto flex h-full w-full flex-col">
        <div class="space-y-2 lg:min-h-36">
          <div class="mx-auto h-8 w-3/4 rounded bg-gray-300"></div>
          <div class="mx-auto h-12 w-1/2 rounded bg-gray-300"></div>
          <div class="mx-auto mt-1 h-6 w-1/3 rounded bg-gray-300"></div>
          <div class="mx-auto mt-2 h-4 w-full rounded bg-gray-300"></div>
          <div class="mx-auto mt-2 h-4 w-1/3 rounded bg-gray-300"></div>
        </div>
        <div class="mb-8 mt-4 flex w-full flex-col space-y-2 self-center font-semibold">
          <div class="h-6 w-1/2 rounded bg-gray-300"></div>
          <ul class="list-none space-y-2 text-lg">
            <li class="h-4 w-full rounded bg-gray-300"></li>
            <li class="h-4 w-full rounded bg-gray-300"></li>
            <li class="h-4 w-full rounded bg-gray-300"></li>
            <li class="h-4 w-full rounded bg-gray-300"></li>
          </ul>
        </div>
        <div class="mt-auto space-y-4">
          <div class="h-10 w-full rounded bg-gray-300"></div>
        </div>
      </div>
    </div>
  );
}
