import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUserData } from "../../../services/cameraService";

const actFetchUserProfile = createAsyncThunk(
  "profile/actFectUderProfile",
  async (_, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const res = await fetchUserData();
      return res?.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch user data",
      );
    }
  },
);

export default actFetchUserProfile;
