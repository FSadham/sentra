// store/notificationSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { formatDistanceToNow } from "date-fns";
import { actGetNotificationsThunk } from "../actions/actGetAllNotifications";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: { list: [], loading: false, error: null },
  reducers: {
    addNotification: (state, action) => {
      // تحويل الوقت لشكل مقروء فور وصوله
      const newNotif = {
        ...action.payload,
        formattedTime: formatDistanceToNow(new Date(), { addSuffix: true }),
      };
      state.list.unshift(newNotif);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actGetNotificationsThunk.pending, (state) => {
      state.loading = "pending";
    });
    builder.addCase(actGetNotificationsThunk.fulfilled, (state, action) => {
      state.loading = "succssed";
      state.list = action.payload.map((n) => ({
        ...n,
        formattedTime: formatDistanceToNow(new Date(n.timestamp), {
          addSuffix: true,
        }),
      }));
    });
    builder.addCase(actGetNotificationsThunk.rejected, (state, action) => {
      state.loading = "failed";
      state.error = action.payload;
    });
  },
});

export const { addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
