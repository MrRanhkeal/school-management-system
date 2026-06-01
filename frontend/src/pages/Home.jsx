import React from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Users, BookOpen, BarChart2, ArrowRight } from "lucide-react";
import config from "../../config.js";

const FEATURES = [
  { icon: Users,        label: "Student Management",  desc: "Enroll, track, and manage student records effortlessly." },
  { icon: GraduationCap,label: "Teacher Profiles",    desc: "Manage faculty assignments and performance." },
  { icon: BookOpen,     label: "Class Scheduling",    desc: "Organize classes, timetables, and curricula." },
  { icon: BarChart2,    label: "Grades & Reports",    desc: "Generate detailed academic reports instantly." },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-base)",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Navbar */}
      <nav style={{
        height: "var(--header-height)",
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-color)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, background: "var(--color-primary)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "#fff",
          }}>E</div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>EduManage</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn btn-secondary" onClick={() => navigate(config.routes.login)}>Sign In</button>
          <button className="btn btn-primary" onClick={() => navigate(config.routes.register)}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px",
        gap: 24,
      }}>
        <span className="badge badge-info" style={{ fontSize: 13 }}>School Management System</span>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(32px, 6vw, 60px)",
          fontWeight: 800,
          lineHeight: 1.15,
          maxWidth: 700,
          color: "var(--text-primary)",
        }}>
          Manage Your School <span style={{ color: "var(--color-primary)" }}>Smarter</span>
        </h1>
        <p style={{
          fontSize: 18, color: "var(--text-secondary)",
          maxWidth: 520, lineHeight: 1.7,
        }}>
          A complete platform to manage students, teachers, classes, attendance, and grades — all in one place.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button
            className="btn btn-primary"
            style={{ fontSize: 16, padding: "14px 32px" }}
            onClick={() => navigate(config.routes.register)}
          >
            Get Started Free <ArrowRight size={18} />
          </button>
          <button
            className="btn btn-secondary"
            style={{ fontSize: 16, padding: "14px 32px" }}
            onClick={() => navigate(config.routes.login)}
          >
            Sign In
          </button>
        </div>
      </section>

      {/* Features */}
      <section style={{
        padding: "60px 40px",
        background: "var(--bg-surface)",
        borderTop: "1px solid var(--border-color)",
      }}>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: 28, fontWeight: 700,
          textAlign: "center",
          marginBottom: 40,
        }}>Everything you need</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20, maxWidth: 1000, margin: "0 auto",
        }}>
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="card" style={{ textAlign: "center", gap: 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: "var(--color-primary-light)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Icon size={24} color="var(--color-primary)" />
              </div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{label}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
