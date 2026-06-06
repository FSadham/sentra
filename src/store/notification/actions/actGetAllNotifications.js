import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllNotification } from "../../../services/cameraService";

export const actGetNotificationsThunk = createAsyncThunk(
  "notifications/actGetAllNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllNotification(); // API بتاعك
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load notifications",
      );
    }
  },
);
