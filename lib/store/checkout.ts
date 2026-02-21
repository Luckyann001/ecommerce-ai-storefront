import { CartItem } from "@/lib/store/types";

export type CheckoutSessionInput = {
  cartItems: CartItem[];
  customerId?: string;
  successUrl: string;
  cancelUrl: string;
};

export type CheckoutSession = {
  provider: "stripe" | "shopify" | "custom";
  checkoutUrl: string;
  sessionId: string;
};

export interface CheckoutProviderAdapter {
  createSession(input: CheckoutSessionInput): Promise<CheckoutSession>;
}

// Extension point:
// 1) Implement CheckoutProviderAdapter for your payment provider.
// 2) Call adapter.createSession from a server route (e.g. /api/checkout/session).
// 3) Replace cart drawer placeholder CTA with redirect to checkoutUrl.
