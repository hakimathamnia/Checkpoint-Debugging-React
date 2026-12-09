import CartItem from "./CartItem";

function Cart({ items, onIncrease, onRemove }) {
  return (
    <section className="cart">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <CartItem key={index} item={item} onIncrease={onIncrease} onRemove={onRemove} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default Cart;
