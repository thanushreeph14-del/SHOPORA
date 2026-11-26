import { createSlice } from "@reduxjs/toolkit";

const savedCart = (() => {
  try { return JSON.parse(localStorage.getItem("shopora-cart")) || []; } catch { return []; }
})();
const savedTheme = localStorage.getItem("shopora-dark") === "true";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: savedCart, darkMode: savedTheme },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
      localStorage.setItem("shopora-cart", JSON.stringify(state.items));
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("shopora-cart", JSON.stringify(state.items));
    },
    increaseQuantity(state, action) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) item.quantity += 1;
      localStorage.setItem("shopora-cart", JSON.stringify(state.items));
    },
    decreaseQuantity(state, action) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      localStorage.setItem("shopora-cart", JSON.stringify(state.items));
    },
    clearCart(state) {
      state.items = [];
      localStorage.setItem("shopora-cart", "[]");
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem("shopora-dark", String(state.darkMode));
    }
  }
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, toggleDarkMode } = cartSlice.actions;
export default cartSlice.reducer;