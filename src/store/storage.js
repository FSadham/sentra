import createWebStorage from "redux-persist/lib/storage/createWebStorage";

// هذا الكود يمنع الخطأ عند تشغيل التطبيق في بيئة لا تدعم localStorage
const storage = {
  getItem: (key) => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined") {
        resolve(localStorage.getItem(key));
      } else {
        resolve(null);
      }
    });
  },
  setItem: (key, value) => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined") {
        localStorage.setItem(key, value);
        resolve(value);
      } else {
        resolve();
      }
    });
  },
  removeItem: (key) => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined") {
        localStorage.removeItem(key);
      }
      resolve();
    });
  },
};

export default storage;
