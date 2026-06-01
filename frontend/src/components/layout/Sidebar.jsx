import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen,
  ClipboardCheck, BarChart2, LogOut, Menu, X, ChevronRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import config from "../../../config.js";

const NAV_ITEMS = [
  { label: "Dashboard",  icon: LayoutDashboard,  path: config.routes.dashboard  },
  { label: "Students",   icon: Users,             path: config.routes.students   },
  { label: "Teachers",   icon: GraduationCap,     path: config.routes.teachers   },
  { label: "Classes",    icon: BookOpen,           path: config.routes.classes    },
  { label: "Attendance", icon: ClipboardCheck,     path: config.routes.attendance },
  { label: "Grades",     icon: BarChart2,          path: config.routes.grades     },
];

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { user, logout } = useAuth();

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate(config.routes.login);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 99,
            display: "none",
          }}
          className="mobile-overlay"
        />
      )}

      <aside
        style={{
          position: "fixed",
          top: 0, left: 0, bottom: 0,
          width: collapsed ? "var(--sidebar-collapsed-width)" : "var(--sidebar-width)",
          background: "var(--bg-sidebar)",
          display: "flex",
          flexDirection: "column",
          transition: "width var(--transition)",
          zIndex: 100,
          overflow: "hidden",
        }}
      >
        {/* Logo */}
        <div style={{
          height: "var(--header-height)",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          padding: collapsed ? "0" : "0 20px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}>
          {!collapsed && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32,
                background: "var(--color-primary)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontWeight: 800, fontSize: 16, color: "#fff",
              }}>E</div>
              <span style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700, fontSize: 18,
                color: "#fff",
              }}>EduManage</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.5)",
              padding: 6, borderRadius: 6,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "color var(--transition)",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "#fff"}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {NAV_ITEMS.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path ||
              (path !== config.routes.dashboard && location.pathname.startsWith(path));
            return (
              <button
                key={path}
                onClick={() => handleNav(path)}
                title={collapsed ? label : undefined}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: collapsed ? "12px 0" : "11px 14px",
                  justifyContent: collapsed ? "center" : "flex-start",
                  borderRadius: 10,
                  marginBottom: 4,
                  background: active ? "rgba(37,99,235,0.25)" : "transparent",
                  color: active ? "#fff" : "rgba(255,255,255,0.55)",
                  fontWeight: active ? 600 : 400,
                  fontSize: 14,
                  transition: "all var(--transition)",
                  position: "relative",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {active && (
                  <span style={{
                    position: "absolute", left: 0, top: "20%", bottom: "20%",
                    width: 3, borderRadius: "0 2px 2px 0",
                    background: "var(--color-primary)",
                  }} />
                )}
                <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
                {!collapsed && <span>{label}</span>}
                {!collapsed && active && <ChevronRight size={14} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </nav>

        {/* User footer */}
        <div style={{
          padding: "12px 8px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}>
          {!collapsed && user && (
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "8px 14px", marginBottom: 4,
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "var(--color-primary)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0,
              }}>
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user.name || "User"}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "capitalize" }}>
                  {user.role || "admin"}
                </div>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            title={collapsed ? "Logout" : undefined}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: collapsed ? "12px 0" : "11px 14px",
              justifyContent: collapsed ? "center" : "flex-start",
              borderRadius: 10,
              background: "transparent",
              color: "rgba(255,255,255,0.45)",
              fontSize: 14,
              transition: "all var(--transition)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(239,68,68,0.15)";
              e.currentTarget.style.color = "#F87171";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "rgba(255,255,255,0.45)";
            }}
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .mobile-overlay { display: block !important; }
          aside {
            width: var(--sidebar-width) !important;
            transform: ${mobileOpen ? "translateX(0)" : "translateX(-100%)"};
          }
        }
      `}</style>
    </>
  );
}
