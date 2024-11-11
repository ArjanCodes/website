import type { APIRoute } from "astro";
import Stripe from "stripe";

export function getStaticPaths(): {
  params: { id: string };
  props: {
    productIds: string[];
  };
}[] {
  return [
    {
      params: { id: "tsdm" },
      props: {
        productIds: [
          "prod_QxeCzYGd4uCF8N",
          "prod_QxeDs8Jl4pY0Cx",
          "prod_QxeElGKBgyqqSw",
        ],
      },
    },
    {
      params: { id: "tsam" },
      props: {
        productIds: [
          "prod_QxeGDmSg5yhlX3",
          "prod_QxeHMzn4LJEaIl",
          "prod_QxeIUR4ma4JBHR",
        ],
      },
    },
    { params: { id: "nlp" }, props: { productIds: ["prod_QwiCrGFT2ZrFGI"] } },
    {
      params: { id: "30ddc" },
      props: {
        productIds: [
          "prod_QwiZik1ne8hiO5",
          "prod_QwicJY1KUIuGUB",
          "prod_QwiReouXQL6ufF",
        ],
      },
    },
  ];
}

export const GET: APIRoute = async ({ params, request, props }) => {
  const stripe = new Stripe(import.meta.env.STRIPE_KEY, {
    typescript: true,
  });

  const { productIds = [] } = props as { productIds: string[] };

  const prices = await stripe.prices.search({
    query: productIds.map((id) => `product:"${id}"`).join(" OR "),
    expand: ["data.product", "data.currency_options"],
  });

  const products = await Promise.all(
    prices.data.map(async (price) => {
      const product = price.product as Stripe.Product;

      const paymentLinks = await stripe.paymentLinks.list({
        limit: 100,
        expand: ["data.line_items"],
      });

      return {
        id: product.id,
        name: product.metadata.display_name,
        description: product.metadata.tagline,
        imageUrl: product.images[0],
        features: product.marketing_features,
        highlight: product.metadata.highlight,
        payment_link: paymentLinks.data
          .filter((link) =>
            link.line_items?.data.some((item) => item.price?.id === price.id),
          )
          .map((link) => link.url)[0],
        prices: Object.entries(price.currency_options || {}).map(
          ([currency, price]) => ({
            currency,
            amount: (price.unit_amount || 0) / 100,
          }),
        ),
      };
    }),
  );

  return new Response(
    JSON.stringify({
      ...products.sort(
        (a, b) => productIds.indexOf(a.id) - productIds.indexOf(b.id),
      ),
    }),
    {
      headers: {
        "content-type": "application/json",
      },
    },
  );
};
