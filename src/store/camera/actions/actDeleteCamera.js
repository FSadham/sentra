import { createAsyncThunk } from "@reduxjs/toolkit";
import { deleteCamera } from "../../../services/cameraService";

const actDeleteCamereThunk = createAsyncThunk(
  "camera/deleteCamera",
  async (cameraId, thunkApi) => {
    const { rejectWithValue } = thunkApi;

    try {
      await deleteCamera(cameraId);
      return cameraId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to Delete camera",
      );
    }
  },
);

export default actDeleteCamereThunk;
