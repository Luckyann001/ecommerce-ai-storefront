"use client";

import { useCart } from "@/components/cart/CartProvider";
import { Product } from "@/lib/store/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <button onClick={() => addItem(product, 1)}>
      Add to cart
    </button>
  );
}
