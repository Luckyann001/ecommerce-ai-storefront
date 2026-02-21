"use client";

import { useMemo, useState } from "react";
import { FilterSidebar } from "@/components/store/FilterSidebar";
import { ProductGrid } from "@/components/store/ProductGrid";
import { RecommendationRail } from "@/components/store/RecommendationRail";
import { useCart } from "@/components/cart/CartProvider";
import { products } from "@/lib/store/data";

export function StorePageClient() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(200);
  const { items } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesPrice = product.price <= maxPrice;

      return matchesQuery && matchesCategory && matchesPrice;
    });
  }, [maxPrice, query, selectedCategory]);

  return (
    <main className="page store-page">
      <header className="page-header">
        <h1>Store</h1>
        <p>Search products, filter by category and price, and discover AI-generated bundles.</p>
      </header>

      <section className="store-toolbar">
        <input
          type="search"
          placeholder="Search by product name, use case, or tag"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </section>

      <section className="store-layout">
        <FilterSidebar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          maxPrice={maxPrice}
          onPriceChange={setMaxPrice}
        />

        <div>
          <ProductGrid products={filteredProducts} />
          <RecommendationRail
            title="AI picks for this session"
            cartProductIds={items.map((item) => item.productId)}
          />
        </div>
      </section>
    </main>
  );
}
