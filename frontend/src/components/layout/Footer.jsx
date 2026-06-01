import React from "react";

export default function Footer() {
  return (
    <footer style={{
      padding: "12px 24px",
      borderTop: "1px solid var(--border-color)",
      background: "var(--bg-surface)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 8,
      flexShrink: 0,
    }}>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
        © {new Date().getFullYear()} EduManage. All rights reserved.
      </span>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
        v1.0.0
      </span>
    </footer>
  );
}
