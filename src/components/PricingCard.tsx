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
  heading: string;
  prices: Price[];
  features: string[];
  payment_link: string;
  highlight: boolean;
};

async function productFetcher(stripeProductId: string): Promise<Product> {
  const response = await fetch(
    `http://localhost:8080/?secret=${import.meta.env.PUBLIC_RETRIEVE_B2C_PRODUCT_SECRET}&stripe_product_id=${stripeProductId}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

function formatPrice(price: Price | undefined): string | undefined {
  if (!price) return undefined;

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency,
  });

  return formatter.format(price.amount);
}

export default function PricingCard(props: Props) {
  const [product] = createResource(() => props.stripeProductId, productFetcher);
  const [price, setPrice] = createSignal<string | undefined>();
  const [estimatedPrice, setEstimatedPrice] = createSignal<
    string | undefined
  >();
  const [firstFeature, setFirstFeature] = createSignal<string | undefined>();

  createEffect(() => {
    if (!product()) return;

    // Set the first feature to be the "Everything in" feature if it exists
    const features = product()?.features || [];
    const everythingIn = features[0]?.includes("Everything in");
    setFirstFeature(everythingIn ? features[0] : undefined);

    // Set the price and estimated price
    const prices = product()?.prices || [];
    const defaultPrice = formatPrice(
      prices.find((p) => p.currency === "eur" || p.currency === "usd"),
    );
    const localPrice = formatPrice(
      prices.find((p) => p.currency !== "eur" && p.currency !== "usd"),
    );
    setPrice(defaultPrice);
    setEstimatedPrice(localPrice);
  });

  return (
    <div class="h-full w-full rounded-md bg-white p-4 text-primary-light sm:p-8">
      <div class="mx-auto flex h-full w-full flex-col">
        <Show
          when={product()}
          fallback={<div class="text-secondary-light">Loading...</div>}
        >
          {(prod) => (
            <>
              <CardHeader
                name={prod().name}
                heading={prod().heading}
                price={price()}
                estimatedPrice={estimatedPrice()}
              />
              <CardContent
                firstFeature={firstFeature()}
                features={prod().features.slice(1)}
              />
              <CardFooter
                paymentLink={prod().payment_link}
                // highlight={prod().highlight}
                highlight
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
  heading: string;
  price?: string;
  estimatedPrice?: string;
}) {
  return (
    <div class="space-y-2 lg:min-h-36">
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
      <h6 class="text-center text-base font-normal">{props.heading}</h6>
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
