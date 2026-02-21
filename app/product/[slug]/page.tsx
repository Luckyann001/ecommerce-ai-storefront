import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/store/ProductDetailClient";
import { getProductBySlug } from "@/lib/store/data";

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="page">
      <p>
        <Link href="/store">Back to store</Link>
      </p>
      <ProductDetailClient product={product} />
    </main>
  );
}
