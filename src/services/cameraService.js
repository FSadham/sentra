import api from "./api";

// auth

export const logout = () => {
  return api.post("/api/user/logout");
};

// profile api

export const fetchUserData = () => {
  return api.get("/api/user/profile");
};

export const editUserName = (name) => {
  return api.patch("/api/user/profile", name);
};

// camera api

export const addCamera = (data) => {
  return api.post("/api/cameras", data);
};
export const editCamera = (data, cameraId) => {
  return api.patch(`/api/cameras/${cameraId}`, data);
};
export const deleteCamera = (cameraId) => {
  return api.delete(`/api/cameras/${cameraId}`);
};

export const getAllCameras = () => {
  return api.get("/api/cameras");
};
export const getSingleCamera = (cameraId) => {
  return api.get(`/api/cameras/${cameraId}`);
};

// alert

export const getAllNotification = () => {
  return api.get("api/incidents");
};
