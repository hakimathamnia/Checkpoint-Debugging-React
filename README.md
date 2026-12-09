# Checkpoint – Debugging React

**Tech Corner** is a small React shop used to practise debugging with **React Developer Tools**. It has several components that share state through props: product list, search bar, cart with quantities and a gift wrap option, and a cart total.

The app was written with five bugs (wrong prop name, mutated state, wrong data type, duplicated state and index keys). I found them with the Components tab of React DevTools, fixed them one by one and documented each step.

➡️ **Full debugging report: [DEBUGGING.md](DEBUGGING.md)** (symptoms, DevTools screenshots, causes, fixes and checks)

Author: Hakim Athamnia – [github.com/hakimathamnia](https://github.com/hakimathamnia)

![The app after debugging](docs/screenshots/app-fixed.png)

## Run the app

```bash
npm install
npm run dev
```

Then open the app and the **⚛ Components** tab of React Developer Tools.

## See the bugs

The first commit contains the version with the bugs, and each fix has its own commit:

```bash
git log --oneline
git checkout c7ff12e      # version with the 5 bugs
git checkout main         # fixed version
```

## Structure

```
src/
├── App.jsx                  cart and search state, handlers
├── data/products.js         catalogue (prices come as strings, like from an API)
└── components/
    ├── SearchBar.jsx        controlled search input
    ├── ProductList.jsx      list of products
    ├── ProductCard.jsx      one product + "Add to cart"
    ├── Cart.jsx             list of cart items
    ├── CartItem.jsx         one cart line, local "gift wrap" state
    └── CartSummary.jsx      number of items and total
docs/screenshots/            React DevTools screenshots before / after each fix
```

Built with React 19 and Vite.
