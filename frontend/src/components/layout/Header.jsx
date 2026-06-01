import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Bell, Search, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

const ROUTE_TITLES = {
  "/dashboard":  { title: "Dashboard",   subtitle: "Welcome back! Here's what's happening today." },
  "/students":   { title: "Students",    subtitle: "Manage and view all student records." },
  "/teachers":   { title: "Teachers",    subtitle: "Manage teacher profiles and assignments." },
  "/classes":    { title: "Classes",     subtitle: "View and manage school classes." },
  "/attendance": { title: "Attendance",  subtitle: "Track and record student attendance." },
  "/grades":     { title: "Grades",      subtitle: "Manage student grades and reports." },
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const { user }  = useAuth();
  const [search, setSearch] = useState("");

  const info = ROUTE_TITLES[location.pathname] ||
    { title: "EduManage", subtitle: "School Management System" };

  return (
    <header style={{
      height: "var(--header-height)",
      background: "var(--bg-surface)",
      borderBottom: "1px solid var(--border-color)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      flexShrink: 0,
      gap: 16,
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>

      {/* Left: hamburger (mobile) + page info */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
        <button
          onClick={onMenuClick}
          className="mobile-menu-btn"
          style={{
            display: "none",
            background: "transparent",
            color: "var(--text-secondary)",
            padding: 6, borderRadius: 8,
            alignItems: "center", justifyContent: "center",
          }}
        >
          <Menu size={22} />
        </button>
        <div style={{ minWidth: 0 }}>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 700,
            color: "var(--text-primary)",
            whiteSpace: "nowrap",
          }}>{info.title}</h1>
        </div>
      </div>

      {/* Center: search */}
      <div style={{
        flex: 1,
        maxWidth: 400,
        position: "relative",
        display: "flex",
        alignItems: "center",
      }}
        className="header-search"
      >
        <Search size={16} style={{
          position: "absolute", left: 12,
          color: "var(--text-muted)", pointerEvents: "none",
        }} />
        <input
          className="input"
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: 38, height: 38 }}
        />
      </div>

      {/* Right: bell + avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button style={{
          background: "transparent",
          color: "var(--text-secondary)",
          padding: 8, borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", transition: "background var(--transition)",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "var(--bg-base)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <Bell size={20} />
          <span style={{
            position: "absolute", top: 6, right: 6,
            width: 8, height: 8, borderRadius: "50%",
            background: "var(--color-danger)",
            border: "2px solid var(--bg-surface)",
          }} />
        </button>

        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "var(--color-primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 14, color: "#fff", cursor: "pointer",
          flexShrink: 0,
        }}>
          {user?.name?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .header-search   { display: none !important; }
        }
      `}</style>
    </header>
  );
}
