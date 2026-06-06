import { createSlice } from "@reduxjs/toolkit";
import actFetchUserProfile from "../actions/actFetchUserProfile";
import actEditUserNameThunk from "../actions/actEditUserName";

const profileSlice = createSlice({
  name: "profile",
  initialState: { user: {}, loading: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    // get user data profile

    builder.addCase(actFetchUserProfile.pending, (state) => {
      state.loading = "pending";
    });
    builder.addCase(actFetchUserProfile.fulfilled, (state, action) => {
      state.loading = "successfuly";
      state.user = action.payload;
      console.log(state.user);
    });
    builder.addCase(actFetchUserProfile.rejected, (state, action) => {
      state.loading = "feild";
      state.error = action.payload;
    });

    // update user name profile
    builder.addCase(actEditUserNameThunk.pending, (state) => {
      state.loading = "pending";
    });
    builder.addCase(actEditUserNameThunk.fulfilled, (state, action) => {
      state.loading = "successfuly";
      state.user = { ...state.user, name: action.payload.name };
      console.log(state.user);
    });
    builder.addCase(actEditUserNameThunk.rejected, (state, action) => {
      state.loading = "feild";
      state.error = action.payload;
    });
  },
});

export default profileSlice.reducer;
