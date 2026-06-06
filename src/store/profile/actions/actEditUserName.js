import { createAsyncThunk } from "@reduxjs/toolkit";
import { editUserName } from "../../../services/cameraService";

const actEditUserNameThunk = createAsyncThunk(
  "profile/actEditUserName",
  async (name, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const res = await editUserName(name);
      console.log(res.data);
      return res?.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);

export default actEditUserNameThunk;
