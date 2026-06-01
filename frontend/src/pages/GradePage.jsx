import React, { useState } from "react";
import { Plus, Download } from "lucide-react";

const SUBJECTS = ["Mathematics", "English", "Science", "History", "Computer Science", "Khmer"];

const MOCK_GRADES = [
  { id: 1, student: "Sophea Keo",    class: "10A", grades: [92, 88, 95, 78, 90, 85] },
  { id: 2, student: "Raksmei Chan",  class: "9B",  grades: [75, 92, 80, 88, 70, 95] },
  { id: 3, student: "Dara Pich",     class: "11C", grades: [60, 72, 68, 55, 88, 70] },
  { id: 4, student: "Sreyleak Hok",  class: "8A",  grades: [95, 90, 97, 92, 88, 96] },
  { id: 5, student: "Vicheka Tep",   class: "12B", grades: [50, 58, 62, 45, 70, 55] },
];

const avg  = arr => Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
const letter = n => n >= 90 ? "A" : n >= 80 ? "B" : n >= 70 ? "C" : n >= 60 ? "D" : "F";
const gradeColor = g => g === "A" ? "success" : g === "B" ? "info" : g === "C" ? "warning" : "danger";

export default function GradePage() {
  const [clsFilter, setCls] = useState("all");

  const filtered = clsFilter === "all"
    ? MOCK_GRADES
    : MOCK_GRADES.filter(g => g.class === clsFilter);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Grades</h1>
          <p className="page-subtitle">Academic performance & reports</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-secondary"><Download size={15} /> Export</button>
          <button className="btn btn-primary"><Plus size={16} /> Add Grade</button>
        </div>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: 20 }}>
        <select className="input" value={clsFilter} onChange={e => setCls(e.target.value)}
          style={{ width: "auto" }}>
          <option value="all">All Classes</option>
          {["10A","9B","11C","8A","12B"].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap" style={{ border: "none", borderRadius: "var(--border-radius)" }}>
          <table>
            <thead>
              <tr>
                <th>Student</th><th>Class</th>
                {SUBJECTS.map(s => <th key={s} style={{ minWidth: 80 }}>{s.split(" ")[0]}</th>)}
                <th>Average</th><th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(row => {
                const average = avg(row.grades);
                const gLetter = letter(average);
                return (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{row.student}</td>
                    <td>{row.class}</td>
                    {row.grades.map((g, i) => (
                      <td key={i} style={{
                        color: g >= 80 ? "var(--color-success)" : g >= 60 ? "var(--text-primary)" : "var(--color-danger)",
                        fontWeight: 600,
                      }}>{g}</td>
                    ))}
                    <td style={{ fontWeight: 700 }}>{average}</td>
                    <td><span className={`badge badge-${gradeColor(gLetter)}`}>{gLetter}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
        {[["A","90–100","success"],["B","80–89","info"],["C","70–79","warning"],["D","60–69","danger"],["F","<60","danger"]].map(([g, range, type]) => (
          <div key={g} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-secondary)" }}>
            <span className={`badge badge-${type}`}>{g}</span>{range}
          </div>
        ))}
      </div>
    </div>
  );
}
