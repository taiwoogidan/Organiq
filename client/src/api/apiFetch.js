
const SERVER = import.meta.env.VITE_SERVER;
const REFRESH_URL = `${SERVER}/api/auth/refresh`;

let refreshPromise = null;

const refreshAccessToken = async () => {
  if (!refreshPromise) {
    console.log("1. Starting refresh request...");
    console.log("Refresh URL:", REFRESH_URL);

    refreshPromise = fetch(REFRESH_URL, {
      method: "POST",
      credentials: "include",
    })
      .then((response) => {
        console.log("2. Refresh response:", response.status);
        return response.ok;
      })
      .catch((error) => {
        console.error("Refresh request failed:", error);
        return false;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

export const apiFetch = async (endpoint, options = {}) => {
  const url = `${SERVER}${endpoint}`;

  console.log("Requesting:", url);

  let response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  console.log("Profile/API response:", response.status);

  if (response.status !== 401) {
    console.log("No refresh triggered.");
    return response;
  }

  console.log("3. Access token rejected. Attempting refresh...");

  const refreshed = await refreshAccessToken();

  if (!refreshed) {
    console.log("4. Refresh failed.");
    return response;
  }

  console.log("5. Refresh successful. Retrying original request...");

  response = await fetch(url, {
    ...options,
    credentials: "include",
  });

  console.log("6. Retry response:", response.status);

  return response;
};
