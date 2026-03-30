import { useState } from "react";

const CartRow = ({ item, updateQuantity, removeItem }) => {
  const [loading, setLoading] = useState(false);

  const inc = async () => {
    setLoading(true);
    await updateQuantity(item.menuItemId, item.quantity + 1);
    setLoading(false);
  };

  const dec = async () => {
    if (item.quantity <= 1) return;
    setLoading(true);
    await updateQuantity(item.menuItemId, item.quantity - 1);
    setLoading(false);
  };

  return (
    <tr>
      <td>{item.name}</td>

      <td>
        <button onClick={dec} disabled={loading || item.quantity <= 1}>-</button>
        <span>{item.quantity}</span>
        <button onClick={inc} disabled={loading}>+</button>
      </td>

      <td>₹{item.price}</td>

      <td>₹{item.price * item.quantity}</td>

      <td>
        <button onClick={() => removeItem(item.menuItemId)}>
          Remove
        </button>
      </td>
    </tr>
  );
};

export default CartRow;