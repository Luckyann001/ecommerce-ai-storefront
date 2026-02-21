import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "@/app/globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"]
});

export const metadata: Metadata = {
  title: "AI Ecommerce Storefront Kit",
  description: "Next.js storefront kit with search, cart state, and AI recommendations"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <CartProvider>
          <header className="site-header">
            <Link href="/" className="brand-wordmark">
              Atelier Commerce
            </Link>
            <nav>
              <Link href="/store">Store</Link>
            </nav>
          </header>

          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
