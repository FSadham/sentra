import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  enableSounds: true, // القيمة الافتراضية
  enableNotifications: true,
};

const settingSlice = createSlice({
  name: "setting",
  initialState,
  reducers: {
    toggleSound: (state) => {
      state.enableSounds = !state.enableSounds;
    },
    toggleNotifications: (state) => {
      state.enableNotifications = !state.enableNotifications;
    },
  },
});

export const { toggleSound, toggleNotifications } = settingSlice.actions;

export default settingSlice.reducer;
