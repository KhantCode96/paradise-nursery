import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: {} },
  reducers: {
    addItem(state, { payload: plant }) {
      if (!state.items[plant.id]) {
        state.items[plant.id] = { ...plant, quantity: 1 };
      }
    },
    increaseQuantity(state, { payload: id }) {
      const item = state.items[id];
      if (item) item.quantity += 1;
    },
    decreaseQuantity(state, { payload: id }) {
      const item = state.items[id];
      if (!item) return;

      if (item.quantity === 1) {
        delete state.items[id];
      } else {
        item.quantity -= 1;
      }
    },
    removeItem(state, { payload: id }) {
      delete state.items[id];
    },
  },
});

export const { addItem, increaseQuantity, decreaseQuantity, removeItem } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => Object.values(selectCartItems(state))
  .reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) => Object.values(selectCartItems(state))
  .reduce((total, item) => total + item.price * item.quantity, 0);

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatPrice = (cents) => usd.format(cents / 100);

export default cartSlice.reducer;
