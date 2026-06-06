import { createAsyncThunk } from "@reduxjs/toolkit";
import { logout } from "../../../services/cameraService";

const actLogout = createAsyncThunk("auth/actLogout", async (_, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;
  try {
    const res = await logout();
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to logout");
  }
});

export default actLogout;
