import axios from "axios";

// Single shared axios instance used by every page/component.
// withCredentials: true is essential - it tells the browser to send the
// httpOnly JWT cookie with every request (and accept Set-Cookie on login).
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export default api;
