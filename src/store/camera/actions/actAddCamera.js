import { createAsyncThunk } from "@reduxjs/toolkit";
import { addCamera } from "../../../services/cameraService";
const actAddCameraThunk = createAsyncThunk(
  "camera/actAddCamera",
  async (formData, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await addCamera(formData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add camera",
      );
    }
  },
);

export default actAddCameraThunk;
