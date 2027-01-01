import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import toast from "react-hot-toast";

// Normal requests are much faster than this
const SLOW_REQUEST_MS = 4000;
const TOAST_ID = "slow-request";

// One timer for each request that hasn't been answered yet
const timers = new Map<InternalAxiosRequestConfig, number>();

const showNotice = () => {
  // The same id is used every time, so several slow requests only show one message
  toast.loading("Savory is waking up after a quiet period. This can take up to a minute.", {
    id: TOAST_ID,
  });
};

const startTimer = (config: InternalAxiosRequestConfig) => {
  // An image upload can be slow because of its size, so it doesn't mean that Savory is waking up
  if (!(config.data instanceof FormData)) {
    timers.set(config, window.setTimeout(showNotice, SLOW_REQUEST_MS));
  }
};

const stopTimer = (config?: InternalAxiosRequestConfig) => {
  if (!config) return;

  window.clearTimeout(timers.get(config));
  timers.delete(config);

  // Keep the message while other requests are still waiting
  if (timers.size === 0) {
    toast.dismiss(TOAST_ID);
  }
};

/**
 * Tells the user that Savory is waking up when a request takes more than a few seconds.
 * The free database sleeps when nobody uses it, and the first request has to wait for it.
 */
export const showNoticeForSlowRequests = (client: AxiosInstance) => {
  client.interceptors.request.use((config) => {
    startTimer(config);
    return config;
  });

  client.interceptors.response.use(
    (response) => {
      stopTimer(response.config);
      return response;
    },
    (error) => {
      stopTimer(error.config);
      return Promise.reject(error);
    }
  );
};
