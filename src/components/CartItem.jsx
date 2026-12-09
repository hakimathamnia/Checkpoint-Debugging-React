import { useState } from "react";

function CartItem({ item, onIncrease, onRemove }) {
  const [giftWrap, setGiftWrap] = useState(false);

  return (
    <li className="cart-item">
      <div className="cart-item-top">
        <span className="name">{item.name}</span>
        <button className="remove" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}>
          ×
        </button>
      </div>
      <div className="cart-item-bottom">
        <span className="qty">
          Qty: {item.quantity}
          <button onClick={() => onIncrease(item.id)} aria-label={`Add one ${item.name}`}>
            +
          </button>
        </span>
        <label className="gift">
          <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
          Gift wrap
        </label>
      </div>
    </li>
  );
}

export default CartItem;
