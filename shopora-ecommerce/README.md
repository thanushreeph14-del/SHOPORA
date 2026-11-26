# Shopora — E-commerce Frontend

A responsive React e-commerce frontend built for the Unlox Week 05 Minor Project: **E-commerce Frontend with Redux/Context**.

## Features
- Responsive home page, product listing, product details and cart pages
- Redux Toolkit global state (products, cart and wishlist)
- React Router navigation
- Search by product name, category filter and price sorting
- Add/remove cart items and update quantities
- Cart subtotal, delivery and total calculations
- Cart and wishlist persistence with localStorage
- Wishlist toggle, dark mode and login/register demo UI
- Loading and error handling for the local product catalogue
- Reusable components and clean folder structure

## Tech stack
React, Vite, Redux Toolkit, React Redux, React Router, Lucide React and plain CSS.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open the folder in VS Code.
4. Open Terminal → New Terminal.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
shopora-ecommerce/
├── public/
├── src/
│   ├── app/store.js
│   ├── components/
│   ├── data/products.js
│   ├── features/cart/cartSlice.js
│   ├── features/wishlist/wishlistSlice.js
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## State management
- `cartSlice` contains add, remove, quantity increment/decrement and clear actions.
- `wishlistSlice` contains add/remove/toggle actions.
- The Redux store combines both slices.
- Cart and wishlist state are saved to localStorage and restored on startup.

## Notes
- This is a frontend learning project. Checkout and authentication are demonstration flows; no real payment or account is created.
- Product images are loaded from Unsplash. An internet connection is needed for remote images.
- You can edit the catalogue in `src/data/products.js`.

## Suggested GitHub submission
Create a new public GitHub repository named `shopora-ecommerce`, then upload the extracted project files. Do not upload `node_modules` or `dist`.
