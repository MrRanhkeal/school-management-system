import React from "react";
import { Users, GraduationCap, BookOpen, ClipboardCheck, TrendingUp, TrendingDown } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";

const STATS = [
  { label: "Total Students",  value: "1,284", icon: Users,           color: "var(--color-primary)",  bg: "var(--color-primary-light)", trend: "+12", up: true },
  { label: "Teachers",        value: "86",    icon: GraduationCap,   color: "var(--color-success)",  bg: "var(--color-success-light)", trend: "+3",  up: true },
  { label: "Active Classes",  value: "48",    icon: BookOpen,        color: "var(--color-warning)",  bg: "var(--color-warning-light)", trend: "0",   up: null },
  { label: "Avg Attendance",  value: "94%",   icon: ClipboardCheck,  color: "var(--color-info)",     bg: "var(--color-info-light)",    trend: "-2%", up: false },
];

const ENROLL_DATA = [
  { month: "Jan", students: 1100 }, { month: "Feb", students: 1140 },
  { month: "Mar", students: 1180 }, { month: "Apr", students: 1200 },
  { month: "May", students: 1240 }, { month: "Jun", students: 1284 },
];

const GRADE_DATA = [
  { grade: "A", count: 320 }, { grade: "B", count: 410 },
  { grade: "C", count: 280 }, { grade: "D", count: 180 },
  { grade: "F", count: 94  },
];

const RECENT_STUDENTS = [
  { name: "Sophea Keo",   grade: "10A", status: "active",  joined: "May 20, 2025" },
  { name: "Raksmei Chan", grade: "9B",  status: "active",  joined: "May 18, 2025" },
  { name: "Dara Pich",    grade: "11C", status: "pending", joined: "May 15, 2025" },
  { name: "Sreyleak Hok", grade: "8A",  status: "active",  joined: "May 12, 2025" },
  { name: "Vicheka Tep",  grade: "12B", status: "inactive",joined: "May 10, 2025" },
];

export default function DashboardPage() {
  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's what's happening today.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {STATS.map(({ label, value, icon: Icon, color, bg, trend, up }) => (
          <div key={label} className="card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12, background: bg,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700 }}>{value}</div>
              {trend !== "0" && (
                <div style={{
                  display: "flex", alignItems: "center", gap: 4, marginTop: 4,
                  fontSize: 12, fontWeight: 600,
                  color: up ? "var(--color-success)" : up === false ? "var(--color-danger)" : "var(--text-muted)",
                }}>
                  {up ? <TrendingUp size={12} /> : up === false ? <TrendingDown size={12} /> : null}
                  {trend} this month
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 24 }}
        className="charts-row"
      >
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Enrollment Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={ENROLL_DATA}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={45} />
              <Tooltip />
              <Area type="monotone" dataKey="students" stroke="#2563EB" strokeWidth={2} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Grade Distribution</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={GRADE_DATA} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="grade" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} width={35} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563EB" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent students */}
      <div className="card">
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Recently Enrolled Students</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Enrolled</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_STUDENTS.map(s => (
                <tr key={s.name}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.grade}</td>
                  <td>
                    <span className={`badge badge-${s.status === "active" ? "success" : s.status === "pending" ? "warning" : "danger"}`}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{s.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .charts-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
