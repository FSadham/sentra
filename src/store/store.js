import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "@reduxjs/toolkit";
import cameraReducer from "./camera/slice/cameraSlice";
import notificationReducer from "./notification/slice/notificationSlice";
import settingsReducer from "./setting/slice/settingSlice";
import profileReducer from "./profile/slice/profileSlice";
import authReducer from "./auth/slice/authSlice"; // تأكد من الاسم هنا

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storageMethods from "redux-persist/lib/storage";

const storage = storageMethods.default || storageMethods;

// --- التصحيح هنا ---
/*
const authPersistConfig = {
  key: "auth",
  storage: storage, // غيرنا storageEngine لـ storage
  whitelist: ["userInfo"], // تأكد إن دي الأسامي اللي جوه الـ initialState بتاع الـ authSlice
};
*/

const rootReducer = combineReducers({
  // بنعمل persist للـ auth لوحده عشان نتحكم في الـ whitelist بتاعته
  auth: authReducer,
  camera: cameraReducer,
  settings: settingsReducer,
  notifications: notificationReducer,
  profile: profileReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["settings"], // بنحفظ الإعدادات والـ auth (اللي جواه التوكنز)
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
