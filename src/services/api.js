import axios from "axios";

const api = axios.create({
  baseURL: "https://sentra.runasp.net/",
  // withCredentials: true, add just if refresh store in cookie
});

export default api;

// 🔹 request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access-token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🔹 response interceptor
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh-token");

        if (!refreshToken) {
          // window.location.href = "/login";
          return Promise.reject(error);
        }

        const res = await api.post("/api/auth/refresh", {
          refreshToken,
        });

        const newAccessToken = res.data.accessToken;
        const newRefreshToken = res.data.refreshToken;

        localStorage.setItem("access-token", newAccessToken);
        localStorage.setItem("refresh-token", newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (err) {
        localStorage.removeItem("access-token");
        localStorage.removeItem("refresh-token");
      }
    }

    return Promise.reject(error);
  },
);
/**
    يعني إيه interceptor أصلاً؟
    👉 يعني:

    في كود بيتنفذ قبل الطلب
    وفي كود بيتنفذ بعد الرد

    ====================================

    🧠 config ده:

    object فيه كل تفاصيل الطلب:

    {
    url: "/users",
    method: "get",
    headers: {},
    data: {},
    }

    ====================================

    .use = "سجّل function تتنفذ"

    successFn → لو الدنيا تمام
    errorFn → لو حصل error

 */
