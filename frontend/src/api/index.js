import axios from "axios";
import config from "../../config.js";

// Create axios instance
const api = axios.create({
  baseURL: config.api.baseURL || "http://localhost:5001/api",
  timeout: config.api.timeout,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach token
api.interceptors.request.use(
  (cfg) => {
    const token = localStorage.getItem(config.auth.tokenKey);
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(config.auth.tokenKey);
      localStorage.removeItem(config.auth.userKey);
      window.location.href = config.routes.login;
    }
    return Promise.reject(error);
  }
);

// ── Auth ─────────────────────────────────────────────
export const authAPI = {
  login: (credentials) => api.post("auth/login", credentials),
  register: (data) => api.post("/auth/register", data),
  logout: () => api.post("/auth/logout"),
  getProfile: () => api.get("/auth/profile"),
};

// ── Students ──────────────────────────────────────────
export const studentsAPI = {
  getAll: (params) => api.get("/students", { params }),
  getById: (id) => api.get(`/students/${id}`),
  create: (data) => api.post("/students", data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
};

// ── Teachers ──────────────────────────────────────────
export const teachersAPI = {
  getAll: (params) => api.get("/teachers", { params }),
  getById: (id) => api.get(`/teachers/${id}`),
  create: (data) => api.post("/teachers", data),
  update: (id, data) => api.put(`/teachers/${id}`, data),
  delete: (id) => api.delete(`/teachers/${id}`),
};

// ── Classes ───────────────────────────────────────────
export const classesAPI = {
  getAll: (params) => api.get("/classes", { params }),
  getById: (id) => api.get(`/classes/${id}`),
  create: (data) => api.post("/classes", data),
  update: (id, data) => api.put(`/classes/${id}`, data),
  delete: (id) => api.delete(`/classes/${id}`),
};

// ── Attendance ────────────────────────────────────────
export const attendanceAPI = {
  getAll: (params) => api.get("/attendance", { params }),
  getByClass: (classId, date) =>
    api.get(`/attendance/class/${classId}`, { params: { date } }),
  mark: (data) => api.post("/attendance", data),
  update: (id, data) => api.put(`/attendance/${id}`, data),
};

// ── Grades ────────────────────────────────────────────
export const gradesAPI = {
  getAll: (params) => api.get("/grades", { params }),
  getByStudent: (studentId) => api.get(`/grades/student/${studentId}`),
  create: (data) => api.post("/grades", data),
  update: (id, data) => api.put(`/grades/${id}`, data),
  delete: (id) => api.delete(`/grades/${id}`),
};

// ── Dashboard ─────────────────────────────────────────
export const dashboardAPI = {
  getStats: () => api.get("/dashboard/stats"),
  getRecentActivity: () => api.get("/dashboard/activity"),
};

export default api;

// import axios from "axios";
// import config from "../../config.js";

// // ── Axios Instance ─────────────────────────────
// const api = axios.create({
//   baseURL: config.api.baseURL || "http://localhost:5001/api",
//   timeout: config.api.timeout || 10000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ── Request Interceptor (Attach Token) ─────────
// api.interceptors.request.use(
//   (cfg) => {
//     const token = localStorage.getItem(config.auth.tokenKey);
//     if (token) {
//       cfg.headers.Authorization = `Bearer ${token}`;
//     }
//     return cfg;
//   },
//   (error) => Promise.reject(error)
// );

// // ── Response Interceptor ───────────────────────
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const status = error.response?.status;

//     // 🔥 Handle unauthorized (token expired / invalid)
//     if (status === 401) {
//       localStorage.removeItem(config.auth.tokenKey);
//       localStorage.removeItem(config.auth.userKey);

//       // prevent infinite redirect loop
//       if (window.location.pathname !== config.routes.login) {
//         window.location.href = config.routes.login;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// // ── Helper: extract data safely ────────────────
// const unwrap = (promise) =>
//   promise.then((res) => res.data);

// // ── Auth API ───────────────────────────────────
// export const authAPI = {
//   login: (credentials) =>
//     api.post("/auth/login", credentials),

//   register: (data) =>
//     api.post("/auth/register", data),

//   logout: () =>
//     api.post("/auth/logout"),

//   getProfile: () =>
//     api.get("/auth/profile"),
// };

// // ── Students ───────────────────────────────────
// export const studentsAPI = {
//   getAll: (params) =>
//     api.get("/students", { params }),

//   getById: (id) =>
//     api.get(`/students/${id}`),

//   create: (data) =>
//     api.post("/students", data),

//   update: (id, data) =>
//     api.put(`/students/${id}`, data),

//   delete: (id) =>
//     api.delete(`/students/${id}`),
// };

// // ── Teachers ───────────────────────────────────
// export const teachersAPI = {
//   getAll: (params) =>
//     api.get("/teachers", { params }),

//   getById: (id) =>
//     api.get(`/teachers/${id}`),

//   create: (data) =>
//     api.post("/teachers", data),

//   update: (id, data) =>
//     api.put(`/teachers/${id}`, data),

//   delete: (id) =>
//     api.delete(`/teachers/${id}`),
// };

// // ── Classes ────────────────────────────────────
// export const classesAPI = {
//   getAll: (params) =>
//     api.get("/classes", { params }),

//   getById: (id) =>
//     api.get(`/classes/${id}`),

//   create: (data) =>
//     api.post("/classes", data),

//   update: (id, data) =>
//     api.put(`/classes/${id}`, data),

//   delete: (id) =>
//     api.delete(`/classes/${id}`),
// };

// // ── Attendance ─────────────────────────────────
// export const attendanceAPI = {
//   getAll: (params) =>
//     api.get("/attendance", { params }),

//   getByClass: (classId, date) =>
//     api.get(`/attendance/class/${classId}`, {
//       params: { date },
//     }),

//   mark: (data) =>
//     api.post("/attendance", data),

//   update: (id, data) =>
//     api.put(`/attendance/${id}`, data),
// };

// // ── Grades ─────────────────────────────────────
// export const gradesAPI = {
//   getAll: (params) =>
//     api.get("/grades", { params }),

//   getByStudent: (studentId) =>
//     api.get(`/grades/student/${studentId}`),

//   create: (data) =>
//     api.post("/grades", data),

//   update: (id, data) =>
//     api.put(`/grades/${id}`, data),

//   delete: (id) =>
//     api.delete(`/grades/${id}`),
// };

// // ── Dashboard ──────────────────────────────────
// export const dashboardAPI = {
//   getStats: () =>
//     api.get("/dashboard/stats"),

//   getRecentActivity: () =>
//     api.get("/dashboard/activity"),
// };

// export default api;
