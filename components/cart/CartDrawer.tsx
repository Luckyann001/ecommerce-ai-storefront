"use client";

import { useCart } from "@/components/cart/CartProvider";

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    itemCount,
    subtotal,
    toggle,
    close,
    updateQuantity,
    removeItem,
    clear
  } = useCart();

  return (
    <>
      <button className="cart-fab" onClick={toggle}>
        Cart ({itemCount})
      </button>

      {isOpen ? <button className="overlay" aria-label="Close cart" onClick={close} /> : null}

      <aside className={`cart-drawer ${isOpen ? "open" : ""}`} aria-label="Shopping cart">
        <div className="cart-header">
          <h2>Your cart</h2>
          <button onClick={close}>Close</button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? <p>Your cart is empty.</p> : null}
          {items.map((item) => (
            <div key={item.productId} className="cart-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>{formatUsd(item.price)}</p>
                <div className="qty-controls">
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                    +
                  </button>
                  <button onClick={() => removeItem(item.productId)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <p>
            Subtotal <strong>{formatUsd(subtotal)}</strong>
          </p>
          <div className="checkout-actions">
            <button onClick={clear} disabled={items.length === 0}>
              Clear cart
            </button>
            <button disabled={items.length === 0}>Checkout (integration point)</button>
          </div>
        </div>
      </aside>
    </>
  );
}
