import axios from "axios";
import toast from "react-hot-toast";
import i18n from "../i18n";
import type { AuthResponse } from "../types";
import { showNoticeForSlowRequests } from "./slowRequestNotice";

// The version is added here, so VITE_API_URL can stay the same when the API gets a new version
const API_BASE_URL = `${import.meta.env.VITE_API_URL}/v1`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Gets new tokens. It has its own client, so a failed refresh doesn't start another refresh
const refreshClient = axios.create({ baseURL: API_BASE_URL });

// Must come before the interceptors below, so the timer stops before a refresh starts
showNoticeForSlowRequests(api);
showNoticeForSlowRequests(refreshClient);

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: string | null) => void;
  reject: (error: unknown) => void;
}> = [];

/** Removes only the login from this browser, so that the chosen language is kept */
const removeLogin = () => {
  ["token", "refreshToken", "user"].forEach((key) => localStorage.removeItem(key));
};

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Request interceptor - Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle 401 errors and refresh tokens
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // A 401 from login means wrong email or password, not an expired session
    const isAuthRequest = originalRequest?.url?.startsWith("/auth/");

    // If 401 and we haven't tried to refresh yet
    if (error.response?.status === 401 && !isAuthRequest && !originalRequest._retry) {
      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refreshToken");
      const accessToken = localStorage.getItem("token");

      if (!refreshToken || !accessToken) {
        // No refresh token, logout
        isRefreshing = false;
        removeLogin();
        window.location.href = "/";
        return Promise.reject(error);
      }

      try {
        // Call refresh endpoint
        const response = await refreshClient.post<AuthResponse>("/auth/refresh", {
          accessToken,
          refreshToken,
        });

        const { accessToken: newAccessToken, refreshToken: newRefreshToken } = response.data;

        // Store new tokens
        localStorage.setItem("token", newAccessToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        // Update authorization header
        api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Process queued requests
        processQueue(null, newAccessToken);

        isRefreshing = false;

        // Retry original request
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout
        processQueue(refreshError, null);
        isRefreshing = false;

        removeLogin();
        toast.error(i18n.t("auth.sessionExpired"));

        setTimeout(() => {
          window.location.href = "/";
        }, 1000);

        return Promise.reject(refreshError);
      }
    }

    // The page that made the request shows the error message
    return Promise.reject(error);
  }
);

export default api;
