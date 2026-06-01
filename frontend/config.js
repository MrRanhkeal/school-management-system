// Application Configuration
const config = {
  app: {
    name: "EduManage",
    version: "1.0.0",
    description: "School Management System",
  },

  api: {
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api",
    timeout: 10000,
  },

  auth: {
    tokenKey: "school_mgmt_token",
    userKey: "school_mgmt_user",
  },

  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },

  roles: {
    ADMIN: "admin",
    TEACHER: "teacher",
    STUDENT: "student",
    PARENT: "parent",
  },

  routes: {
    home: "/",
    login: "/login",
    register: "/register",
    dashboard: "/dashboard",
    students: "/students",
    teachers: "/teachers",
    classes: "/classes",
    attendance: "/attendance",
    grades: "/grades",
  },
};

export default config;
