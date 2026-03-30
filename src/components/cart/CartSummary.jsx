const CartSummary = ({ total }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default CartSummary;