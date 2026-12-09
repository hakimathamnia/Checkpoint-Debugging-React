import { useState } from "react";
import products from "./data/products";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CartSummary from "./components/CartSummary";

function App() {
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");

  // Create a new array and a new object for the updated item:
  // React compares references, so mutating the existing item never triggers a re-render.
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const addToCart = (product) => {
    const alreadyInCart = cart.some((i) => i.id === product.id);
    if (alreadyInCart) {
      increaseQuantity(product.id);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  const visibleProducts = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Tech Corner</h1>
        <p>Small shop used to practise debugging with React DevTools</p>
      </header>

      <div className="layout">
        <main>
          <SearchBar query={query} onQueryChange={setQuery} />
          <ProductList products={visibleProducts} onAddToCart={addToCart} />
        </main>

        <aside className="sidebar">
          <Cart items={cart} onIncrease={increaseQuantity} onRemove={removeFromCart} />
          <CartSummary items={cart} />
        </aside>
      </div>
    </div>
  );
}

export default App;
