# Debugging report – Tech Corner

This file describes how I found and fixed the bugs of the sample app with **React Developer Tools** (Components tab).

The first commit contains the app with its bugs. Each fix then has its own commit, so the history shows the state of the code before and after every correction:

```
c7ff12e  Add sample shop app (version to debug)
82cbad2  Fix missing onAdd prop on ProductCard
2b08fe6  Fix quantity update: replace state mutation with an immutable update
db46b75  Fix cart total: convert prices to numbers and multiply by quantity
fbcaf54  Fix search: lift the query state up and make SearchBar controlled
edc40e1  Fix cart item keys: use the product id instead of the index
```

## Setup

1. Install the extension: **React Developer Tools** on the Chrome Web Store or Firefox Add-ons.
   Without a browser extension, the standalone version works too: `npx react-devtools`.
2. Start the app with `npm run dev` and open it in the browser.
3. Open the browser DevTools (F12) and go to the **⚛ Components** tab.

What I used in the Components tab:

- the **component tree**, with the `key` of each element of a list
- the **props** and **hooks** panels of the selected component (values can be expanded)
- **rendered by**, to know which parent passes the props
- **source**, to jump to the file and line of the component
- the **highlight** in the page when a component is hovered in the tree

## Component tree

```
App                      state: cart, query
├── SearchBar            props: query, onQueryChange
├── ProductList          props: products, onAddToCart
│   └── ProductCard × 6  props: product, onAdd
├── Cart                 props: items, onIncrease, onRemove
│   └── CartItem × n     props: item, onIncrease, onRemove · state: giftWrap
└── CartSummary          props: items
```

## Summary

| # | Symptom | Cause found with DevTools | Fix |
|---|---------|---------------------------|-----|
| 1 | "Add to cart" crashes | `ProductCard` receives `addToCart`, but reads `onAdd` | pass the prop with the expected name |
| 2 | "+" does not change the quantity | the props show `quantity: 3`, the screen shows 1: state mutated in place | immutable update with `map` and a new object |
| 3 | Total shows `€012.5049.90` | `price` is the string `"12.50"` | convert prices to numbers, multiply by quantity |
| 4 | Search does not filter | `SearchBar` has its own state `"key"`, `App` still has `query: ""` | lift the state up, controlled input |
| 5 | Gift wrap moves to another product | `CartItem key="0"` keeps its state but receives another item | `key={item.id}` instead of the index |

---

## Bug 1 – Missing prop: "Add to cart" does nothing

**Symptom.** Clicking "Add to cart" does not add anything, and the console shows `TypeError: onAdd is not a function`, thrown from the click handler of `ProductCard`.

**Investigation.** In the Components tab I selected the first `ProductCard`. The props panel lists `addToCart: addToCart()` and `product`, but there is no `onAdd`. The component destructures `{ product, onAdd }`, so `onAdd` is `undefined`.

"Rendered by" shows that the props come from `ProductList.jsx:17`, which is where the wrong name is passed.

![ProductCard props before the fix](docs/screenshots/01-missing-prop-before.png)

**Fix.** `ProductList.jsx`:

```diff
- <ProductCard key={product.id} product={product} addToCart={onAddToCart} />
+ <ProductCard key={product.id} product={product} onAdd={onAddToCart} />
```

**Check.** The props panel now shows `onAdd: addToCart()` and the product appears in the cart.

![ProductCard props after the fix](docs/screenshots/01-missing-prop-after.png)

---

## Bug 2 – Incorrect state: the "+" button does not update the quantity

**Symptom.** With the mouse in the cart, I clicked "+" twice. The cart still shows "Qty: 1".

**Investigation.** I selected the `CartItem` and expanded the `item` prop: it shows **`quantity: 3`**, while the screen shows 1. The data has changed, but the component was not rendered again.

In `App.jsx`:

```js
const item = cart.find((i) => i.id === id);
item.quantity += 1;   // modifies the object that is already in the state
setCart(cart);        // same array reference
```

React compares the new state with the previous one using `Object.is`. Since `cart` is the same array, React considers that nothing changed and skips the render. DevTools shows 3 because it reads the object that was mutated.

![Mutated state: props show 3, the screen shows 1](docs/screenshots/02-mutated-state-before.png)

**Fix.** Create a new array and a new object for the updated item, using the updater form of `setCart` so that two quick clicks both count:

```js
const increaseQuantity = (id) => {
  setCart((prevCart) =>
    prevCart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
  );
};
```

**Check.** The quantity on the screen and the `quantity` prop in DevTools are now the same.

![Quantity after the fix](docs/screenshots/02-mutated-state-after.png)

---

## Bug 3 – Wrong data type: the total is `€012.5049.90`

**Symptom.** With a mouse (€12.50) and a keyboard (€49.90) in the cart, the total shows `€012.5049.90`.

**Investigation.** I selected `CartSummary` and expanded `items[0]`: the price is displayed between quotes, **`price: "12.50"`**, so it is a string, not a number. In the reducer, `0 + "12.50"` gives `"012.50"`, then `"012.50" + "49.90"` gives `"012.5049.90"`: the prices are concatenated. Reading the code also showed that the quantity was not used in the total.

The strings come from `data/products.js`, which is shaped like an API response.

![CartSummary props: price is a string](docs/screenshots/03-string-price-before.png)

**Fix.**

- convert the prices once, where the data enters the app (`data/products.js`):

  ```js
  const products = rawProducts.map((product) => ({ ...product, price: Number(product.price) }));
  ```

- compute `price × quantity` and format the result (`CartSummary.jsx`):

  ```js
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // ...
  Total: €{total.toFixed(2)}
  ```

- format the price in `ProductCard` with `toFixed(2)`, since `49.9` would otherwise be displayed without the trailing zero.

**Check.** `price: 12.5` is now a number (no quotes) and 2 mice + 1 keyboard give **€74.90**.

![CartSummary after the fix](docs/screenshots/03-string-price-after.png)

---

## Bug 4 – Duplicated state: the search does not filter

**Symptom.** Typing "key" in the search field keeps the 6 products on the screen.

**Investigation.** I selected `SearchBar`: its props show `query: ""`, but its hooks show a **`State: "key"`**. Then I selected `App`, which filters the list: its second state is still **`""`**.

So the text is stored in two places. `SearchBar` copies the prop into its own state with `useState(query)`, which only uses the prop as an initial value, and it never calls `onQueryChange`. `App` never learns what the user typed. The props panel shows that `onQueryChange` is passed to `SearchBar`, and the code shows it is never called.

![SearchBar has its own state "key"](docs/screenshots/04-duplicated-state-before.png)
![App still has query: ""](docs/screenshots/04-duplicated-state-before-app.png)

**Fix.** Keep a single source of truth in `App` and make `SearchBar` a controlled component:

```jsx
function SearchBar({ query, onQueryChange }) {
  return (
    <input
      type="search"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
    />
  );
}
```

**Check.** `SearchBar` no longer has hooks and receives `query: "key"`, `App` shows `State: "key"`, and only the Mechanical Keyboard remains.

![SearchBar after the fix](docs/screenshots/04-duplicated-state-after.png)
![App after the fix](docs/screenshots/04-duplicated-state-after-app.png)

---

## Bug 5 – Unexpected behaviour: "Gift wrap" jumps to another product

**Symptom.** I added the mouse and the keyboard, ticked "Gift wrap" on the mouse, then removed the mouse. The keyboard is now ticked, although I never touched it.

**Investigation.** Before removing, the tree shows `CartItem key="0"` (mouse, `State: true`) and `CartItem key="1"` (keyboard).

![Before removing: two CartItem with keys 0 and 1](docs/screenshots/05-index-key-before-1.png)

After removing the mouse, only `CartItem key="0"` remains. Its `item` prop is now the **keyboard** (`id: 2`), but its hook still holds **`State: true`**.

![After removing: key 0 now receives the keyboard but keeps State: true](docs/screenshots/05-index-key-before-2.png)

`Cart.jsx` uses the array index as key. When the first item is removed, the keyboard moves to index 0. React sees the same key, keeps the existing component (and its `giftWrap` state) and only gives it new props.

**Fix.** Use a key that identifies the product:

```diff
- {items.map((item, index) => (
-   <CartItem key={index} item={item} ... />
+ {items.map((item) => (
+   <CartItem key={item.id} item={item} ... />
```

**Check.** The tree shows `CartItem key="2"` for the keyboard, with `State: false`. Each product now keeps its own state.

![CartItem after the fix](docs/screenshots/05-index-key-after.png)

---

## Final verification

After the five fixes I tested the whole app again (with `npm run build` and `npm run lint` passing):

- adding a product, adding the same product again, and the "+" button all update the quantity
- 2 mice + 2 keyboards + 1 laptop stand: **5 items, €156.80** (12.50 × 2 + 49.90 × 2 + 32.00)
- the out-of-stock product cannot be added
- removing a product keeps the gift wrap option on the right products
- the search is case-insensitive ("STAND" finds the Laptop Stand), and an empty result shows a message
- no error in the console

![The app after debugging](docs/screenshots/app-fixed.png)

## What I keep from this checkpoint

- Compare what DevTools shows with what the screen shows. When they disagree (bug 2), React has not re-rendered, which usually means the state was mutated.
- Quotes around a value in the props panel mean a string. Many calculation bugs come from the data type, not from the formula.
- One piece of data should live in one component. If two components each have their own copy, they get out of sync (bug 4).
- The `key` decides which component keeps which state. In a list where items can be removed or reordered, use a stable id, never the index.
- "Rendered by" goes straight to the parent that passes a wrong prop.
