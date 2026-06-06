import { createSlice } from "@reduxjs/toolkit";
import actAddCameraThunk from "../actions/actAddCamera";
import actGetAllCamerasThunk from "../actions/actGetAllCameras";
import actEditCameraThunk from "../actions/actEditCamera";
import actDeleteCamereThunk from "../actions/actDeleteCamera";

const initialState = {
  list: {
    cameraRecords: [],
    loading: "idle",
    error: null,
  },

  add: {
    loading: "idle",
    error: null,
  },

  edit: {
    loading: "idle",
    error: null,
  },
  delete: {
    loading: "idle",
    error: null,
  },
};

export const cameraSlice = createSlice({
  name: "camera",
  initialState,
  reducers: {
    resetAddCamera: (state) => {
      state.add.loading = "idle";
      state.add.error = null;
    },
    resetGetAllCamera: (state) => {
      state.list.loading = "idle";
      state.list.error = null;
    },
    resetEditCamera: (state) => {
      state.edit.loading = "idle";
      state.edit.error = null;
    },
    resetDeleteCamera: (state) => {
      state.delete.loading = "idle";
      state.delete.error = null;
    },
  },
  extraReducers: (builder) => {
    // get all cameras

    builder.addCase(actGetAllCamerasThunk.pending, (state) => {
      state.list.loading = "pending";
    });

    builder.addCase(actGetAllCamerasThunk.fulfilled, (state, action) => {
      state.list.loading = "succeeded";
      state.list.cameraRecords = action.payload;
    });

    builder.addCase(actGetAllCamerasThunk.rejected, (state, action) => {
      state.list.loading = "failed";
      state.list.error = action.payload;
    });

    // add camera

    builder.addCase(actAddCameraThunk.pending, (state) => {
      state.add.loading = "pending";
    });
    builder.addCase(actAddCameraThunk.fulfilled, (state, action) => {
      state.add.loading = "succeeded";
      state.list.cameraRecords.push(action.payload);
    });
    builder.addCase(actAddCameraThunk.rejected, (state, action) => {
      state.add.loading = "failed";
      state.add.error = action.payload;
    });

    // edit camera

    builder.addCase(actEditCameraThunk.pending, (state) => {
      state.edit.loading = "pending";
    });
    builder.addCase(actEditCameraThunk.fulfilled, (state, action) => {
      state.edit.loading = "succeeded";
      state.list.cameraRecords = state.list.cameraRecords.map((camera) => {
        if (camera.cameraId === action.payload.cameraId) {
          return { ...camera, ...action.payload };
        } else {
          return camera;
        }
      });
    });
    builder.addCase(actEditCameraThunk.rejected, (state, action) => {
      state.edit.loading = "failed";
      state.edit.error = action.payload;
    });

    // delete camera

    builder.addCase(actDeleteCamereThunk.pending, (state) => {
      state.delete.loading = "pending";
    });
    builder.addCase(actDeleteCamereThunk.fulfilled, (state, action) => {
      state.delete.loading = "succeeded";
      state.list.cameraRecords = state.list.cameraRecords.filter(
        (camera) => camera.cameraId !== action.payload,
      );
    });
    builder.addCase(actDeleteCamereThunk.rejected, (state, action) => {
      state.delete.loading = "failed";
      state.delete.error = action.payload;
    });
  },
});

export const {
  resetAddCamera,
  resetGetAllCamera,
  resetEditCamera,
  resetDeleteCamera,
} = cameraSlice.actions;
export {
  actAddCameraThunk,
  actGetAllCamerasThunk,
  actDeleteCamereThunk,
  actEditCameraThunk,
};
export default cameraSlice.reducer;
