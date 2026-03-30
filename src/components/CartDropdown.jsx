import React from "react";

export default function CartDropdown({ cart }) {
  const totalItems =
    cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <div className="cart-wrapper">
      <a className="cart-btn" href="/customer/cart-page">
        🛒 View Cart
        <span className="cart-count">{totalItems}</span>
      </a>

      <div className="cart-preview">
        <h4>Cart Preview</h4>

        {!cart?.items?.length ? (
          <p>Your cart is empty</p>
        ) : (
          cart.items.map((item, i) => (
            <div key={i} className="cart-item">
              <span>{item.name}</span>
              <span>₹{item.price} x {item.quantity}</span>
            </div>
          ))
        )}

        <div className="cart-total">
          Total: ₹{cart?.totalPrice || 0}
        </div>
      </div>
    </div>
  );
}