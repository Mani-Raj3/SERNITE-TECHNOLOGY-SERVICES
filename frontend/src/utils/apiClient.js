import axios from "axios";

const DEFAULT_BASE_URL = "http://localhost:8000/api";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || DEFAULT_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  }
});

// Authentication uses an HttpOnly cookie managed by the browser.
// No request interceptor attaches or stores JWT tokens anywhere.
const getSafeErrorMessage = (error) => {
  if (!error?.response) {
    return "Unable to reach the server. Please check your connection and try again.";
  }

  const { status, data } = error.response;
  const serverMessage = typeof data?.message === "string" ? data.message.trim() : "";
  const looksSafe =
    serverMessage.length > 0 &&
    serverMessage.length <= 120 &&
    !/at\s+\w+\s+\(|stack|exception|node_modules|MongoError/i.test(serverMessage);

  if (looksSafe && status !== 400) {
    return serverMessage;
  }

  if (status === 400) {
    const firstFieldError = Array.isArray(data?.errors)
      ? data.errors.find((item) => typeof item?.message === "string")?.message
      : null;
    return firstFieldError || "Please check the information you entered and try again.";
  }

  if (status === 401) {
    return looksSafe ? serverMessage : "Please sign in to continue.";
  }

  if (status === 403) {
    return "You do not have permission to perform this action.";
  }

  if (status === 409) {
    return looksSafe ? serverMessage : "This record already exists.";
  }

  if (status === 429) {
    return "Too many attempts. Please wait a few minutes and try again.";
  }

  return "Something went wrong. Please try again shortly.";
};

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getSafeErrorMessage(error);
    return Promise.reject(
      Object.assign(new Error(message), {
        status: error?.response?.status ?? null,
        fieldErrors: Array.isArray(error?.response?.data?.errors)
          ? error.response.data.errors
          : []
      })
    );
  }
);

export { getSafeErrorMessage };
export default apiClient;
