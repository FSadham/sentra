import { createAsyncThunk } from "@reduxjs/toolkit";
import { getSingleCamera } from "../../../services/cameraService";

const actGetSingleCameraThunk = createAsyncThunk(
  "camera/getSingleCamere",
  async (cameraId, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await getSingleCamera(cameraId);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get single cameras",
      );
    }
  },
);

export default actGetSingleCameraThunk;
