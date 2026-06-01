import React, { useState } from "react";
import { Search, Plus, Edit2, Trash2 } from "lucide-react";

const MOCK_TEACHERS = [
  { id: 1, name: "Mr. Sovann Lim",   subject: "Mathematics",    classes: 4, email: "sovann@school.edu",   status: "active" },
  { id: 2, name: "Ms. Chanda Prum",  subject: "English",        classes: 3, email: "chanda@school.edu",   status: "active" },
  { id: 3, name: "Mr. Virak Noun",   subject: "Science",        classes: 5, email: "virak@school.edu",    status: "active" },
  { id: 4, name: "Ms. Leakhena Om",  subject: "History",        classes: 2, email: "leakhena@school.edu", status: "on-leave" },
  { id: 5, name: "Mr. Bunna Yem",    subject: "Computer Science",classes:3, email: "bunna@school.edu",    status: "active" },
];

export default function TeacherPage() {
  const [search, setSearch] = useState("");
  const filtered = MOCK_TEACHERS.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Teachers</h1>
          <p className="page-subtitle">{filtered.length} faculty members</p>
        </div>
        <button className="btn btn-primary"><Plus size={16} /> Add Teacher</button>
      </div>

      <div style={{ position: "relative", marginBottom: 20, maxWidth: 360 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input className="input" placeholder="Search teachers..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: 36 }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {filtered.map(t => (
          <div key={t.id} className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: "var(--color-primary-light)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 18, color: "var(--color-primary)", flexShrink: 0,
              }}>{t.name.charAt(0)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{t.subject}</div>
              </div>
              <span className={`badge badge-${t.status === "active" ? "success" : "warning"}`}>
                {t.status}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--text-secondary)" }}>
              <span>{t.classes} classes</span>
              <span>{t.email}</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-secondary" style={{ flex: 1, justifyContent: "center", padding: "8px" }}><Edit2 size={14} /> Edit</button>
              <button className="btn btn-danger"    style={{ padding: "8px 12px" }}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
