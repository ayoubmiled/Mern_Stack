import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice'; // [S8] session state
import cartReducer from './cartSlice'; // [S6] TechStore cart
import uiReducer from './uiSlice'; // [S6 Challenge 3] toasts

// [S6/S8] Central store: one single state tree for the whole app
export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    ui: uiReducer
  }
});
