import { NextRequest, NextResponse } from "next/server";
import { getProductById, products } from "@/lib/store/data";
import { buildRecommendationPrompt } from "@/lib/store/recommendation-prompt";

function rankRecommendations(viewedProductId?: string, cartProductIds: string[] = []) {
  const viewedProduct = viewedProductId ? getProductById(viewedProductId) : undefined;
  const cartProducts = cartProductIds
    .map((id) => getProductById(id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  const excludedIds = new Set<string>([...(viewedProductId ? [viewedProductId] : []), ...cartProductIds]);

  const scored = products
    .filter((product) => !excludedIds.has(product.id))
    .map((product) => {
      let score = 0;

      if (viewedProduct && product.category === viewedProduct.category) {
        score += 3;
      }

      for (const viewedTag of viewedProduct?.tags ?? []) {
        if (product.tags.includes(viewedTag)) {
          score += 2;
        }
      }

      for (const cartProduct of cartProducts) {
        if (product.category === cartProduct.category) {
          score += 2;
        }

        for (const tag of cartProduct.tags) {
          if (product.tags.includes(tag)) {
            score += 1;
          }
        }
      }

      score += product.rating;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((entry) => entry.product);

  return {
    reason:
      viewedProduct || cartProducts.length > 0
        ? "Matched by category and complementary tags"
        : "Trending products based on rating",
    viewedProduct,
    recommendations: scored
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      viewedProductId?: string;
      cartProductIds?: string[];
      intent?: string;
    };

    const viewedProductId = body.viewedProductId;
    const cartProductIds = Array.isArray(body.cartProductIds) ? body.cartProductIds : [];

    const ranked = rankRecommendations(viewedProductId, cartProductIds);
    const prompt = buildRecommendationPrompt({
      viewedProduct: ranked.viewedProduct,
      cartProductIds,
      intent: body.intent
    });

    return NextResponse.json({
      reason: ranked.reason,
      promptPreview: prompt,
      recommendations: ranked.recommendations
    });
  } catch {
    return NextResponse.json(
      {
        reason: "Fallback recommendations",
        recommendations: products.slice(0, 4)
      },
      { status: 200 }
    );
  }
}
