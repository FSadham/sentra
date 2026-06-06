import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// import api from "../../../services/api";

export const actRegisterThunk = createAsyncThunk(
  "auth/registerUser",
  async (registerData, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await axios.post(
        "https://sentra.runasp.net/api/auth/register",
        registerData,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);
