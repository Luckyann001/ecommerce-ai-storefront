# AI Ecommerce Storefront Kit

Next.js + TypeScript starter storefront with search/filter UX, product details, cart drawer state, and AI recommendation rail.

## Implemented Deliverables

- Store listing page with category and price filters plus full-text search.
- Product detail page with image gallery, specs, and add-to-cart action.
- AI recommendation endpoint at `app/api/ai/recommendations/route.ts` and client rail UI.
- Cart drawer with persisted state and subtotal calculation.
- Checkout/payment integration extension points.

## Project Layout

- `app/store/page.tsx`
- `app/product/[slug]/page.tsx`
- `components/store/ProductGrid.tsx`
- `components/store/FilterSidebar.tsx`
- `components/store/RecommendationRail.tsx`
- `components/cart/CartDrawer.tsx`
- `app/api/ai/recommendations/route.ts`
- `lib/store/recommendation-prompt.ts`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000/store`.

## Data Model

Catalog and product types live in:

- `lib/store/types.ts`
- `lib/store/data.ts`

## AI Recommendations

- Endpoint: `POST /api/ai/recommendations`
- Request body:
  ```json
  {
    "viewedProductId": "p-aurora-hoodie",
    "cartProductIds": ["p-nova-pack"],
    "intent": "gift bundle"
  }
  ```
- Response returns:
  - `recommendations`: product array
  - `reason`: recommendation rationale
  - `promptPreview`: generated merchandising prompt text

Current strategy is a deterministic ranking fallback suitable for local/dev use and easy replacement with LLM calls.

## Cart State Management

- Provider: `components/cart/CartProvider.tsx`
- UI: `components/cart/CartDrawer.tsx`
- Features:
  - Add/remove/update quantity
  - Persistent local storage
  - Computed `subtotal` and `itemCount`

## Payment Integration Extension Points

Use `lib/store/checkout.ts` as the provider contract.

1. Create an adapter implementing `CheckoutProviderAdapter` (Stripe/Shopify/custom).
2. Add a secure server route that creates a checkout session.
3. Replace the cart drawer placeholder button to call that route and redirect users.
4. Add webhook handling for order confirmation + inventory sync.

Suggested server route: `app/api/checkout/session/route.ts`

## Notes for Genix Upload

This kit includes:

- Category/search UX
- Product detail template
- AI recommendation rail (related and bundle-style picks)
- Cart + checkout placeholder integration points
