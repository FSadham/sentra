import { createAsyncThunk } from "@reduxjs/toolkit";
import { editCamera } from "../../../services/cameraService";
const actEditCameraThunk = createAsyncThunk(
  "camera/actEditCamera",
  async ({ formData, cameraId }, thunkApi) => {
    const { rejectWithValue } = thunkApi;
    try {
      const res = await editCamera(formData, cameraId);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Edit camera",
      );
    }
  },
);

export default actEditCameraThunk;
