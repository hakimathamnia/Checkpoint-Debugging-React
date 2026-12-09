function CartSummary({ items }) {
  const count = items.reduce((n, item) => n + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-summary">
      <p>
        Items: <strong>{count}</strong>
      </p>
      <p>
        Total: <strong>€{total}</strong>
      </p>
    </div>
  );
}

export default CartSummary;
