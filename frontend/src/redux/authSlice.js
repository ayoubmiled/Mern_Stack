import { createSlice } from '@reduxjs/toolkit';

// [S8] STEP 1 - synchronous read on boot: the session survives F5 refreshes
const loadSaved = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // corrupted localStorage -> treat as logged out
  }
};

const savedUser = loadSaved('user');

const initialState = {
  user: savedUser || null,
  token: localStorage.getItem('token') || null
};

// [S8] Redux auth slice - same pattern as cartSlice (Session 6)
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      // Mirror into localStorage for persistence across reloads
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
