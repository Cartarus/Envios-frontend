import { createSlice } from "@reduxjs/toolkit";

export interface AuthState {
  token: string | null
  isAuthenticated: boolean,
  user: {
    id: string;
    name: string;
    email: string;
  } | null;
}

const initialState: AuthState = {
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  user: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload.token
      state.isAuthenticated = true
      state.user = action.payload.user
      localStorage.setItem('token', action.payload.token)
    },
    logout(state) {
      state.token = null
      state.isAuthenticated = false
      state.user = null
      localStorage.removeItem('token')
    },
  },
});

export const { setToken, logout } = authSlice.actions
export default authSlice.reducer