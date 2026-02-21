import Link from "next/link";

const highlights = [
  {
    title: "AI Curated Discovery",
    body: "Context-aware recommendation rails tuned by shopper intent, product affinity, and bundle relevance."
  },
  {
    title: "Conversion-Centered UX",
    body: "Fast browse-to-detail flow, persistent cart behavior, and checkout extension points designed for scale."
  },
  {
    title: "Composable Foundation",
    body: "Typed catalog model, modular components, and API seams for payments, CRM, and lifecycle automation."
  }
];

export default function Home() {
  return (
    <main className="page landing-page">
      <section className="hero">
        <p className="eyebrow">AI Ecommerce Storefront Kit</p>
        <h1>Premium commerce, shipped with intelligent merchandising.</h1>
        <p className="hero-copy">
          A production-ready Next.js storefront module with curated product discovery,
          recommendation intelligence, and a checkout-ready conversion funnel.
        </p>

        <div className="hero-actions">
          <Link className="btn btn-primary" href="/store">
            Explore Storefront
          </Link>
          <a className="btn btn-ghost" href="#features">
            View Capabilities
          </a>
        </div>
      </section>

      <section className="trust-strip" aria-label="Platform qualities">
        <p>Next.js + TypeScript</p>
        <p>AI Recommendations API</p>
        <p>Cart State + Subtotal Logic</p>
        <p>Payment Integration Hooks</p>
      </section>

      <section id="features" className="feature-grid" aria-label="Core capabilities">
        {highlights.map((item) => (
          <article key={item.title} className="feature-card">
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </section>

      <section className="landing-cta">
        <h2>Move from kit to revenue channel.</h2>
        <p>
          Launch your catalog experience now, then attach your preferred payment processor and order pipeline.
        </p>
        <Link className="btn btn-primary" href="/store">
          Start Selling
        </Link>
      </section>
    </main>
  );
}
