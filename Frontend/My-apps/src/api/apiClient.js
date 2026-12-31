const RAW_API_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080")
  .trim()
  .replace(/\/+$/, "");
const BASE_URL = RAW_API_URL.endsWith("/api") ? RAW_API_URL : `${RAW_API_URL}/api`;

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const apiRequest = async (
  url,
  method = "GET",
  body = null,
  isAuth = false
) => {
  const headers = {
    "Content-Type": "application/json",
    ...(isAuth ? getAuthHeader() : {}),
  };

  const response = await fetch(`${BASE_URL}${url}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid server response");
  }

  if (!response.ok) {
    const pathname = typeof window !== "undefined" ? window.location.pathname : "";
    const isAuthPage = pathname === "/login" || pathname === "/signup" || pathname === "/";
    const hadToken = typeof window !== "undefined" && Boolean(localStorage.getItem("token"));

    if (response.status === 401 && !isAuthPage && hadToken) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    const validationMsg =
      Array.isArray(data?.errors) && data.errors.length > 0
        ? data.errors.map((e) => e.msg).filter(Boolean).join(", ")
        : "";

    throw new Error(data?.error || data?.message || validationMsg || `Request failed (${response.status})`);
  }

  return data;
};