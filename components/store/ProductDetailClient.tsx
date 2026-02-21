"use client";

import { AddToCartButton } from "@/components/store/AddToCartButton";
import { ProductImageGallery } from "@/components/store/ProductImageGallery";
import { RecommendationRail } from "@/components/store/RecommendationRail";
import { useCart } from "@/components/cart/CartProvider";
import { Product } from "@/lib/store/types";

export function ProductDetailClient({ product }: { product: Product }) {
  const { items } = useCart();

  return (
    <>
      <section className="product-layout">
        <ProductImageGallery images={product.images} name={product.name} />

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>

          <p className="price">${product.price}</p>
          <AddToCartButton product={product} />

          <section className="specs">
            <h3>Specifications</h3>
            <ul>
              {product.specs.map((spec) => (
                <li key={spec.label}>
                  <strong>{spec.label}:</strong> {spec.value}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      <RecommendationRail
        title="Frequently bought together"
        viewedProductId={product.id}
        cartProductIds={items.map((item) => item.productId)}
      />
    </>
  );
}
