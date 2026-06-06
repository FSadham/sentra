import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// import api from "../../../services/api";

export const actLoginThunk = createAsyncThunk(
  "auth/loginUser",
  async (userData, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await axios.post(
        "https://sentra.runasp.net/api/auth/login",
        userData,
      );
      console.log(response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);
