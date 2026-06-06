import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllCameras } from "../../../services/cameraService";

const actGetAllCamerasThunk = createAsyncThunk(
  "camera/actGetAllCameras",
  async (_, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await getAllCameras();
      console.log(res.data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get All cameras",
      );
    }
  },
);

export default actGetAllCamerasThunk;
