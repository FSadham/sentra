import { createSlice } from "@reduxjs/toolkit";
import { actLoginThunk } from "../actions/actLoginThunk";
const initialState = {
  userInfo: {
    accessToken: localStorage.getItem("access-token") || null,
    refreshToken: localStorage.getItem("refresh-token") || null,
    role: localStorage.getItem("role") || "",
  },
  loading: false,
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.userInfo = {
        accessToken: null,
        refreshToken: null,
        role: "",
      };
      state.error = null;
      state.loading = false;
      localStorage.removeItem("access-token");
      localStorage.removeItem("refresh-token");
      localStorage.removeItem("role");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(actLoginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(actLoginThunk.fulfilled, (state, action) => {
        state.loading = false;
        const { accessToken, refreshToken, role } = action.payload;
        state.userInfo.accessToken = accessToken;
        state.userInfo.refreshToken = refreshToken;
        state.userInfo.role = role;
        localStorage.setItem("access-token", accessToken);
        localStorage.setItem("refresh-token", refreshToken);
        localStorage.setItem("role", role);
      })
      .addCase(actLoginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});
export const { logout, updateTokens } = authSlice.actions;
export default authSlice.reducer;
