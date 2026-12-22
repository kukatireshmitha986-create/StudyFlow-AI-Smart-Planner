
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const request = async (method, endpoint, body = null) => {
  const token = localStorage.getItem("studyflow_token");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    method,
    headers,
  };

  if (body !== null) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    let data = {};

    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      const error = new Error(
        data.message || "Something went wrong. Please try again."
      );

      error.response = {
        data,
        status: response.status,
      };

      throw error;
    }

    return {
      data,
      status: response.status,
    };
  } catch (error) {
    if (error.response) {
      throw error;
    }

    throw new Error(
      "Unable to connect to the server. Please check your connection.",
      { cause: error }
    );
  }
};

const api = {
  get: (endpoint) => request("GET", endpoint),

  post: (endpoint, body) => request("POST", endpoint, body),

  put: (endpoint, body) => request("PUT", endpoint, body),

  delete: (endpoint) => request("DELETE", endpoint),
};

export default api;
