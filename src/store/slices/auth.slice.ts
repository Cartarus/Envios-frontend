import { createSlice } from "@reduxjs/toolkit";

export interface AuthState {
  token: string | null
  isAuthenticated: boolean,
  user: {
    id: string;
    name: string;
    email: string;
  } | null;
  sessionExpired: boolean;
}

const initialState: AuthState = {
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  user: null,
  sessionExpired: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload.token
      state.isAuthenticated = true
      state.user = action.payload.user
      state.sessionExpired = false
      localStorage.setItem('token', action.payload.token)
    },
    setSessionExpired(state, action) {
      state.sessionExpired = action.payload
    },
    logout(state) {
      state.token = null
      state.isAuthenticated = false
      state.user = null
      state.sessionExpired = false
      localStorage.removeItem('token')
    },
  },
});

export const { setToken, logout, setSessionExpired } = authSlice.actions
export default authSlice.reducer