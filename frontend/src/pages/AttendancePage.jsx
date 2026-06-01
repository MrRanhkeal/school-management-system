import React, { useState } from "react";
import { Check, X, Minus, ChevronLeft, ChevronRight } from "lucide-react";

const STUDENTS = [
  "Sophea Keo", "Raksmei Chan", "Dara Pich", "Sreyleak Hok",
  "Vicheka Tep", "Botum Ros", "Kimhak Meas", "Pisey Long",
];

const STATUS_OPTIONS = [
  { value: "present", label: "Present", icon: Check, color: "var(--color-success)", bg: "var(--color-success-light)" },
  { value: "absent",  label: "Absent",  icon: X,     color: "var(--color-danger)",  bg: "var(--color-danger-light)"  },
  { value: "late",    label: "Late",    icon: Minus,  color: "var(--color-warning)", bg: "var(--color-warning-light)" },
];

const today = new Date().toISOString().split("T")[0];

export default function AttendancePage() {
  const [date, setDate] = useState(today);
  const [cls, setCls]   = useState("10A");
  const [records, setRecords] = useState(
    Object.fromEntries(STUDENTS.map(s => [s, "present"]))
  );

  const setStatus = (student, status) =>
    setRecords(prev => ({ ...prev, [student]: status }));

  const counts = STATUS_OPTIONS.reduce((acc, { value }) => {
    acc[value] = Object.values(records).filter(v => v === value).length;
    return acc;
  }, {});

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">Mark and track daily attendance</p>
        </div>
        <button className="btn btn-primary"><Check size={16} /> Save Attendance</button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <select className="input" value={cls} onChange={e => setCls(e.target.value)}
          style={{ width: "auto", minWidth: 140 }}>
          {["10A","9B","11C","8A","12B"].map(c => <option key={c}>{c}</option>)}
        </select>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button style={{ background: "transparent", color: "var(--text-secondary)", padding: 6, borderRadius: 6, display: "flex" }}
            onClick={() => {
              const d = new Date(date); d.setDate(d.getDate() - 1);
              setDate(d.toISOString().split("T")[0]);
            }}><ChevronLeft size={18} /></button>
          <input className="input" type="date" value={date}
            onChange={e => setDate(e.target.value)}
            style={{ width: "auto" }} />
          <button style={{ background: "transparent", color: "var(--text-secondary)", padding: 6, borderRadius: 6, display: "flex" }}
            onClick={() => {
              const d = new Date(date); d.setDate(d.getDate() + 1);
              setDate(d.toISOString().split("T")[0]);
            }}><ChevronRight size={18} /></button>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        {STATUS_OPTIONS.map(({ value, label, color, bg }) => (
          <div key={value} style={{
            background: bg, borderRadius: 10, padding: "12px 20px",
            display: "flex", alignItems: "center", gap: 10, flex: "1 1 120px",
          }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color }}>{counts[value]}</div>
            <div style={{ fontSize: 13, color, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Attendance table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-color)", fontWeight: 700, fontSize: 15 }}>
          Class {cls} — {new Date(date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
        <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
          <table>
            <thead><tr><th>#</th><th>Student Name</th><th>Status</th></tr></thead>
            <tbody>
              {STUDENTS.map((s, i) => (
                <tr key={s}>
                  <td style={{ color: "var(--text-muted)", width: 48 }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{s}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      {STATUS_OPTIONS.map(({ value, label, icon: Icon, color, bg }) => (
                        <button key={value} onClick={() => setStatus(s, value)} style={{
                          display: "flex", alignItems: "center", gap: 5,
                          padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                          background: records[s] === value ? bg : "var(--bg-base)",
                          color: records[s] === value ? color : "var(--text-muted)",
                          border: `1.5px solid ${records[s] === value ? color : "var(--border-color)"}`,
                          transition: "all var(--transition)",
                        }}>
                          <Icon size={12} />{label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
