import { Product } from "@/lib/store/types";

export function buildRecommendationPrompt(input: {
  viewedProduct?: Product;
  cartProductIds: string[];
  intent?: string;
}) {
  const viewed = input.viewedProduct
    ? `${input.viewedProduct.name} (${input.viewedProduct.category})`
    : "None";

  const cart = input.cartProductIds.length > 0
    ? input.cartProductIds.join(", ")
    : "None";

  return [
    "You are an ecommerce merchandising assistant.",
    "Recommend up to 4 product IDs from the provided catalog.",
    "Prioritize category affinity, complementary bundles, and budget coherence.",
    "Return strict JSON: { \"recommendedIds\": string[], \"reason\": string }.",
    `Viewed Product: ${viewed}`,
    `Cart Product IDs: ${cart}`,
    `Customer Intent: ${input.intent ?? "general browsing"}`
  ].join("\n");
}
