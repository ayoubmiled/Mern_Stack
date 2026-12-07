import { createSlice } from '@reduxjs/toolkit';

// [S6 Challenge 1] hydrate the cart from localStorage on boot (survives F5)
const loadSavedItems = () => {
  try {
    return JSON.parse(localStorage.getItem('techstore_cart')) || [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadSavedItems(),
  totalCount: 0,
  totalPrice: 0,
  discountPercent: 0 // [S6 Challenge 2] promo engine state
};

// Recompute the totals for hydrated items so the navbar badge
// is correct immediately after a page refresh
initialState.totalCount = initialState.items.reduce(
  (sum, item) => sum + item.quantity,
  0
);
initialState.totalPrice = initialState.items.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

// [S6 Challenge 1] helper: recompute totals AND persist the cart
const recalculateTotals = (state) => {
  state.totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  localStorage.setItem('techstore_cart', JSON.stringify(state.items));
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        // Thanks to Immer, direct "mutation" produces an immutable snapshot
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      recalculateTotals(state);
    },
    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter(
            (item) => item.id !== action.payload
          );
        }
      }
      recalculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      state.discountPercent = 0;
      localStorage.removeItem('techstore_cart'); // [S6 Challenge 1]
    },
    // [S6 Challenge 2] 20% discount with the code POLY2027
    applyPromoCode: (state, action) => {
      state.discountPercent = action.payload === 'POLY2027' ? 20 : 0;
    }
  }
});

export const { addItem, removeItem, clearCart, applyPromoCode } =
  cartSlice.actions;
export default cartSlice.reducer;
