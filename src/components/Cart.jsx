import CartItem from "./CartItem";

function Cart({ items, onIncrease, onRemove }) {
  return (
    <section className="cart">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <ul>
          {/* The key must identify the product, not its position: with the index,
              removing an item made the next one reuse its local state (gift wrap). */}
          {items.map((item) => (
            <CartItem key={item.id} item={item} onIncrease={onIncrease} onRemove={onRemove} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default Cart;
