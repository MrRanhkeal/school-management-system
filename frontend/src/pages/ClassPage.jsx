import React, { useState } from "react";
import { Plus, Users, Clock, Edit2 } from "lucide-react";

const MOCK_CLASSES = [
  { id: 1, name: "Class 10A", teacher: "Mr. Sovann Lim",  subject: "Mathematics",     students: 32, time: "Mon/Wed 08:00", room: "101" },
  { id: 2, name: "Class 9B",  teacher: "Ms. Chanda Prum", subject: "English",         students: 28, time: "Tue/Thu 09:00", room: "202" },
  { id: 3, name: "Class 11C", teacher: "Mr. Virak Noun",  subject: "Science",         students: 30, time: "Mon/Fri 10:00", room: "Lab 1" },
  { id: 4, name: "Class 8A",  teacher: "Ms. Leakhena Om", subject: "History",         students: 25, time: "Wed/Fri 11:00", room: "103" },
  { id: 5, name: "Class 12B", teacher: "Mr. Bunna Yem",   subject: "Computer Science",students: 22, time: "Tue/Thu 14:00", room: "Lab 2" },
  { id: 6, name: "Class 10C", teacher: "Ms. Chanda Prum", subject: "English",         students: 29, time: "Mon/Wed 13:00", room: "204" },
];

const COLORS = ["var(--color-primary)", "var(--color-success)", "var(--color-warning)", "var(--color-info)", "#8B5CF6", "#EC4899"];

export default function ClassPage() {
  const [view, setView] = useState("grid");

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Classes</h1>
          <p className="page-subtitle">{MOCK_CLASSES.length} active classes</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ display: "flex", border: "1px solid var(--border-color)", borderRadius: 8, overflow: "hidden" }}>
            {["grid", "list"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                padding: "8px 16px", background: view === v ? "var(--color-primary)" : "transparent",
                color: view === v ? "#fff" : "var(--text-secondary)", fontSize: 13, fontWeight: 600,
                transition: "all var(--transition)", textTransform: "capitalize",
              }}>{v}</button>
            ))}
          </div>
          <button className="btn btn-primary"><Plus size={16} /> New Class</button>
        </div>
      </div>

      {view === "grid" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {MOCK_CLASSES.map((cls, i) => (
            <div key={cls.id} className="card" style={{ overflow: "hidden", padding: 0 }}>
              <div style={{ height: 6, background: COLORS[i % COLORS.length] }} />
              <div style={{ padding: "20px 20px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{cls.name}</div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 2 }}>{cls.subject}</div>
                  </div>
                  <button className="btn btn-secondary" style={{ padding: "6px 10px" }}><Edit2 size={13} /></button>
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 12 }}>{cls.teacher}</div>
                <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--text-secondary)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Users size={13} />{cls.students} students
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={13} />{cls.time}
                  </span>
                </div>
                <div style={{ marginTop: 8, fontSize: 12, color: "var(--text-muted)" }}>Room {cls.room}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap" style={{ border: "none", borderRadius: "var(--border-radius)" }}>
            <table>
              <thead><tr><th>Class</th><th>Subject</th><th>Teacher</th><th>Students</th><th>Schedule</th><th>Room</th><th>Actions</th></tr></thead>
              <tbody>
                {MOCK_CLASSES.map(cls => (
                  <tr key={cls.id}>
                    <td style={{ fontWeight: 600 }}>{cls.name}</td>
                    <td>{cls.subject}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{cls.teacher}</td>
                    <td><span className="badge badge-info">{cls.students}</span></td>
                    <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{cls.time}</td>
                    <td>{cls.room}</td>
                    <td><button className="btn btn-secondary" style={{ padding: "6px 10px" }}><Edit2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
