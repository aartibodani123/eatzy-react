import axios from '../api/axiosConfig';
import { useEffect, useState } from "react";

import CartTable from "../components/cart/CartTable";
import CartSummary from "../components/cart/CartSummary";
import "../styles/cart/CartPage.css";
import "../styles/cart/CartTable.css";
import "../styles/cart/CartRow.css";

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const contextPath = "http://localhost:8080"; // adjust backend URL

  const loadCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${contextPath}/customer/cart/view`);
      setCart(res.data?.data || null);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to load cart" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = async (menuItemId, quantity) => {
    try {
      const res = await axios.post(
        `${contextPath}/customer/cart/update-quantity`,
        { menuItemId, quantity }
      );

      loadCart(); 
      setMessage({ type: "success", text: "Quantity updated" });
    } catch (err) {
      setMessage({ type: "error", text: "Update failed" });
    }
  };

  const removeItem = async (menuItemId) => {
    try {
      await axios.post(`${contextPath}/customer/cart/remove`, {
        menuItemId,
      });

      loadCart();
      setMessage({ type: "success", text: "Item removed" });
    } catch (err) {
      setMessage({ type: "error", text: "Remove failed" });
    }
  };

  const placeOrder = async () => {
    try {
      await axios.post(`${contextPath}/customer/orders/place`);
      setMessage({ type: "success", text: "Order placed!" });
      loadCart();
    } catch (err) {
      setMessage({ type: "error", text: "Order failed" });
    }
  };

  if (loading) return <div>Loading cart...</div>;

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {message && (
        <div className={`msg ${message.type}`}>{message.text}</div>
      )}

      {!cart?.items?.length ? (
        <div>Your cart is empty</div>
      ) : (
        <>
          <CartTable
            items={cart.items}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
          />

          <CartSummary total={cart.totalPrice} />

          <button onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;