import { NEXT_PUBLIC_DEVELOPMENT_URL, NEXT_PUBLIC_PRODUCTION_URL } from '@env';
import axios from "axios";
import { getAuthToken } from "./Controllers/TokenController";

const __DEV__ = global?.__DEV__;

const baseURL = __DEV__
  ? NEXT_PUBLIC_DEVELOPMENT_URL
  : NEXT_PUBLIC_PRODUCTION_URL;

const myrouter = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ✅ Request Interceptor
myrouter.interceptors.request.use(
  async (config) => {
    try {
      const token = await getAuthToken(); // in case it's async
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn("Token fetch failed:", err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor
myrouter.interceptors.response.use(
  (response) => {
    return {
      status: response.status,
      data: response.data,
      success: true,
      message: response.data?.message || "Request successful",
    };
  },
  (error) => {
    // console.error("API Error:", error?.response || error?.message);

    const errResponse = error.response || {};
    const data = errResponse.data || {};
    return {
      status: errResponse.status || 500,
      data,
      success: false,
      message: data?.message || "Something went wrong",
    };
  }
);

export default myrouter;
