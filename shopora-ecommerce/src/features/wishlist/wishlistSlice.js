import { createSlice } from "@reduxjs/toolkit";
const readSaved = () => { try { return JSON.parse(localStorage.getItem("shopora-wishlist")) || []; } catch { return []; } };
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: readSaved() },
  reducers: {
    toggleWishlist(state, action) {
      const id = action.payload.id;
      const exists = state.items.some((item) => item.id === id);
      state.items = exists ? state.items.filter((item) => item.id !== id) : [...state.items, action.payload];
      localStorage.setItem("shopora-wishlist", JSON.stringify(state.items));
    },
    removeWishlistItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("shopora-wishlist", JSON.stringify(state.items));
    }
  }
});
export const { toggleWishlist, removeWishlistItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;