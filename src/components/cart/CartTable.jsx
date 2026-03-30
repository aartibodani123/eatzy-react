
import CartRow from "./CartRow";

const CartTable = ({ items, updateQuantity, removeItem }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Subtotal</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item) => (
          <CartRow
            key={item.menuItemId}
            item={item}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
          />
        ))}
      </tbody>
    </table>
  );
};

export default CartTable;