function CartSummary({ items }) {
  const count = items.reduce((n, item) => n + item.quantity, 0);
  // Each line is price x quantity
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-summary">
      <p>
        Items: <strong>{count}</strong>
      </p>
      <p>
        Total: <strong>€{total.toFixed(2)}</strong>
      </p>
    </div>
  );
}

export default CartSummary;
