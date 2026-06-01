import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import GlobalStyles from "./components/styles.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Header  from "./components/layout/Header.jsx";
import Footer  from "./components/layout/Footer.jsx";

import Home           from "./pages/Home.jsx";
import LoginPage      from "./pages/LoginPage.jsx";
import RegisterPage   from "./pages/RegisterPage.jsx";
import DashboardPage  from "./pages/DashboardPage.jsx";
import StudentPage    from "./pages/StudentPage.jsx";
import TeacherPage    from "./pages/TeacherPage.jsx";
import ClassPage      from "./pages/ClassPage.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import GradePage      from "./pages/GradePage.jsx";

import config from "../config.js";

// ── Protected layout wrapper ─────────────────────────
function AppLayout() {
  const [collapsed,   setCollapsed]   = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);

  return (
    <div className="page-layout">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <div className={`main-content${collapsed ? " collapsed" : ""}`}>
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="page-body">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

// ── Auth guard ───────────────────────────────────────
function PrivateRoute() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span className="spinner" style={{ width: 32, height: 32 }} />
    </div>
  );
  return isAuthenticated ? <Outlet /> : <Navigate to={config.routes.login} replace />;
}

function PublicRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to={config.routes.dashboard} replace /> : <Outlet />;
}

// ── App ──────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route element={<PublicRoute />}>
            <Route path={config.routes.login}    element={<LoginPage />} />
            <Route path={config.routes.register} element={<RegisterPage />} />
          </Route>

          <Route path={config.routes.home} element={<Home />} />

          {/* Protected */}
          <Route element={<PrivateRoute />}>
            <Route element={<AppLayout />}>
              <Route path={config.routes.dashboard}  element={<DashboardPage />} />
              <Route path={config.routes.students}   element={<StudentPage />} />
              <Route path={config.routes.teachers}   element={<TeacherPage />} />
              <Route path={config.routes.classes}    element={<ClassPage />} />
              <Route path={config.routes.attendance} element={<AttendancePage />} />
              <Route path={config.routes.grades}     element={<GradePage />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to={config.routes.home} replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
