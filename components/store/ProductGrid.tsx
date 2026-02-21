import Link from "next/link";
import { Product } from "@/lib/store/types";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <p>No products match the current filter criteria.</p>;
  }

  return (
    <section className="product-grid" aria-label="Product list">
      {products.map((product) => (
        <article key={product.id} className="product-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[0]} alt={product.name} />
          <div>
            <p className="eyebrow">{product.category}</p>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="row-between">
              <strong>${product.price}</strong>
              <span>{product.rating.toFixed(1)} ★</span>
            </div>
            <Link href={`/product/${product.slug}`}>View product</Link>
          </div>
        </article>
      ))}
    </section>
  );
}
