"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Product } from "@/lib/store/types";

type RecommendationRailProps = {
  viewedProductId?: string;
  cartProductIds?: string[];
  title?: string;
};

type RecommendationResponse = {
  reason: string;
  recommendations: Product[];
};

export function RecommendationRail({
  viewedProductId,
  cartProductIds = [],
  title = "Recommended for you"
}: RecommendationRailProps) {
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadRecommendations() {
      setLoading(true);
      const response = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ viewedProductId, cartProductIds })
      });

      if (!response.ok) {
        if (active) {
          setData(null);
          setLoading(false);
        }
        return;
      }

      const payload = (await response.json()) as RecommendationResponse;
      if (active) {
        setData(payload);
        setLoading(false);
      }
    }

    loadRecommendations();

    return () => {
      active = false;
    };
  }, [cartProductIds, viewedProductId]);

  return (
    <section className="recommendation-rail" aria-label="AI recommendations">
      <div className="row-between">
        <h3>{title}</h3>
        {data?.reason ? <p className="muted">{data.reason}</p> : null}
      </div>

      {loading ? <p>Loading recommendations...</p> : null}

      {!loading && data && data.recommendations.length === 0 ? (
        <p>No recommendations available.</p>
      ) : null}

      <div className="rail-grid">
        {data?.recommendations.map((product) => (
          <article key={product.id} className="mini-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.images[0]} alt={product.name} />
            <h4>{product.name}</h4>
            <p>${product.price}</p>
            <Link href={`/product/${product.slug}`}>View</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
