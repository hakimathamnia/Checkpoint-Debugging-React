function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <span className="category">{product.category}</span>
      <h3>{product.name}</h3>
      <p className="price">€{product.price.toFixed(2)}</p>
      <p className={outOfStock ? "stock out" : "stock"}>
        {outOfStock ? "Out of stock" : `${product.stock} in stock`}
      </p>
      <button disabled={outOfStock} onClick={() => onAdd(product)}>
        Add to cart
      </button>
    </div>
  );
}

export default ProductCard;
