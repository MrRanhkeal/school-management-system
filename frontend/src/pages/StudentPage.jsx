import React, { useEffect, useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem
} from "@mui/material";
import { Plus, Edit2, Trash2, Search } from "lucide-react";
import api from "../api";

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10 });

  // 🔥 Dialog state
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    class_id: "",
    gender: "Male",
    status: "active",
  });

  // ───────── Fetch ─────────
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/students", {
        params: { page, limit: pagination.limit, search },
      });
      setStudents(res.data.data);
      setPagination(res.data.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search]);

  // ───────── Open Add ─────────
  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",
      email: "",
      class_id: "",
      gender: "Male",
      status: "active",
    });
    setOpen(true);
  };

  // ───────── Open Edit ─────────
  const openEdit = (student) => {
    setEditing(student);
    setForm({
      name: student.name || "",
      email: student.email || "",
      class_id: student.class_id || "",
      gender: student.gender || "Male",
      status: student.status || "active",
    });
    setOpen(true);
  };

  // ───────── Save (Create / Update) ─────────
  const handleSave = async () => {
    try {
      if (!form.name || !form.email) {
        return alert("Name & Email required");
      }

      if (editing) {
        await api.put(`/students/${editing.id}`, form);
      } else {
        await api.post("/students", form);
      }

      setOpen(false);
      fetchStudents();
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.message || "Error saving student");
    }
  };

  // ───────── Delete ─────────
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await api.delete(`/students/${id}`);
    fetchStudents();
  };

  return (
    <div
    >
      {/* Header */}
      <div className="page-header">
        <h2>Students
          ({pagination.total})
        </h2>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add Student
        </button>
      </div>
      {/* Toolbar */}
      <div style={{ position: "relative", marginBottom: 20, maxWidth: 360 }}>
        <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
        <input className="input" placeholder="Search students..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: 36 }} />
      </div>
      {/* Table */}
      <table className="table">
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Email</th><th>Class</th>
            <th>Gender</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="7">Loading...</td></tr>
          ) : students.map((s, i) => (
            <tr key={s.id}>
              <td>{(page - 1) * pagination.limit + i + 1}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.class_name || "-"}</td>
              <td>{s.gender}</td>
              <td>{s.status}</td>
              <td>
                <button onClick={() => openEdit(s)}>
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(s.id)}>
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))
          }
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: 10 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span> Page {page} / {pagination.pages} </span>
        <button disabled={page >= pagination.pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>

      {/* 🔥 MUI Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          {editing ? "Edit Student" : "Add Student"}
        </DialogTitle>

        <DialogContent style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 10 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth
          />

          <TextField
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            fullWidth
          />

          <TextField
            label="Class ID"
            value={form.class_id}
            onChange={(e) => setForm({ ...form, class_id: e.target.value })}
            fullWidth
          />

          <TextField
            select
            label="Gender"
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
          </TextField>

          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editing ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}





// import React, { useEffect, useState } from "react";
// import { Search, Plus, Edit2, Trash2, Filter } from "lucide-react";
// import api from "../api"; // <-- your axios instance

// export default function StudentPage() {
//   const [search, setSearch] = useState("");
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [page, setPage] = useState(1);
//   const [pagination, setPagination] = useState({
//     total: 0,
//     pages: 1,
//     limit: 10,
//   });

//   // Fetch Students
//   const fetchStudents = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get("/students", {
//         params: {
//           page,
//           limit: pagination.limit,
//           search,
//         },
//       });

//       setStudents(res.data.data);
//       setPagination(res.data.pagination);
//     } catch (err) {
//       console.error("Fetch students error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   //add new students
//   const handleAdd = async () => {
//     const name = prompt("Enter student name:");
//     if (!name) return;

//     const email = prompt("Enter email:");
//     if (!email) return;

//     const class_id = prompt("Enter class_id (optional):");

//     try {
//       await api.post("/students", {
//         name,
//         email,
//         class_id: class_id || null,
//         gender: "Male",        // optional default
//         status: "active",      // optional default
//       });

//       fetchStudents();
//     } catch (err) {
//       console.error("Add student error:", err.response?.data || err);
//       alert(err.response?.data?.message || "Failed to add student");
//     }
//   };
//   //update student
//   const handleUpdate = async (student) => {
//     const name = prompt("Enter new name:", student.name);
//     if (!name) return;

//     const email = prompt("Enter new email:", student.email);
//     if (!email) return;

//     const status = prompt("Enter status (active/pending/inactive):", student.status);

//     try {
//       await api.put(`/students/${student.id}`, {
//         name,
//         email,
//         status,
//       });

//       fetchStudents();
//     } catch (err) {
//       console.error("Update student error:", err.response?.data || err);
//       alert(err.response?.data?.message || "Failed to update student");
//     }
//   }; 
//   useEffect(() => {
//     fetchStudents();
//   }, [page, search]);

//   // Delete 
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this student?")) return;

//     try {
//       await api.delete(`/students/${id}`);
//       fetchStudents(); // refresh
//     } catch (err) {
//       console.error("Delete error:", err);
//     }
//   };

//   return (
//     <div className="animate-in">
//       {/* Header */}
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Students</h1>
//           <p className="page-subtitle">
//             {pagination.total} students enrolled
//           </p>
//         </div>
//         <button className="btn btn-primary" onClick={handleAdd}>
//           <Plus size={16} 
//             onClick={handleAdd}
//           /> Add Student
//         </button>
//       </div>

//       {/* Toolbar */}
//       <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
//         <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
//           <Search
//             size={15}
//             style={{
//               position: "absolute",
//               left: 12,
//               top: "50%",
//               transform: "translateY(-50%)",
//               color: "var(--text-muted)",
//             }}
//           />
//           <input
//             className="input"
//             placeholder="Search students..."
//             value={search}
//             onChange={(e) => {
//               setPage(1);
//               setSearch(e.target.value);
//             }}
//             style={{ paddingLeft: 36 }}
//           />
//         </div>

//         <button className="btn btn-secondary">
//           <Filter size={15} /> Filter
//         </button>
//       </div>

//       {/* Table */}
//       <div className="card" style={{ padding: 0 }}>
//         <div className="table-wrap" style={{ borderRadius: "var(--border-radius)", border: "none" }}>
//           <table>
//             <thead>
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>Class</th>
//                 <th>Gender</th>
//                 <th>Email</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} style={{ textAlign: "center", padding: 40 }}>
//                     Loading...
//                   </td>
//                 </tr>
//               ) : students.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>
//                     No students found
//                   </td>
//                 </tr>
//               ) : (
//                 students.map((s, i) => (
//                   <tr key={s.id}>
//                     <td style={{ color: "var(--text-muted)" }}>
//                       {(page - 1) * pagination.limit + i + 1}
//                     </td>

//                     <td>
//                       <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                         <div
//                           style={{
//                             width: 32,
//                             height: 32,
//                             borderRadius: "50%",
//                             background: "var(--color-primary-light)",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             fontWeight: 700,
//                             fontSize: 13,
//                             color: "var(--color-primary)",
//                           }}
//                         >
//                           {s.name?.charAt(0)}
//                         </div>
//                         <span style={{ fontWeight: 600 }}>{s.name}</span>
//                       </div>
//                     </td>

//                     <td>{s.class_name || "-"}</td>
//                     <td>{s.gender || "-"}</td>
//                     <td style={{ color: "var(--text-secondary)" }}>{s.email}</td>

//                     <td>
//                       <span
//                         className={`badge badge-${s.status === "active"
//                             ? "success"
//                             : s.status === "pending"
//                               ? "warning"
//                               : "danger"
//                           }`}
//                       >
//                         {s.status}
//                       </span>
//                     </td>

//                     <td>
//                       <div style={{ display: "flex", gap: 6 }}>
//                         <button className="btn btn-secondary" style={{ padding: "6px 10px" }}>
//                           <Edit2 size={14} 
//                             onClick={() => handleUpdate(s)}
//                           />
//                         </button>

//                         <button
//                           onClick={() => handleDelete(s.id)}
//                           className="btn btn-danger"
//                           style={{ padding: "6px 10px" }}
//                         >
//                           <Trash2 size={14} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Pagination */}
//       <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between" }}>
//         <button
//           className="btn btn-secondary"
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//         >
//           Prev
//         </button>

//         <span>
//           Page {page} / {pagination.pages}
//         </span>

//         <button
//           className="btn btn-secondary"
//           disabled={page >= pagination.pages}
//           onClick={() => setPage(page + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { Search, Plus, Edit2, Trash2, Filter } from "lucide-react";

// const MOCK_STUDENTS = [
//   { id: 1, name: "Sophea Keo",    grade: "10A", dob: "2010-03-14", gender: "Female", status: "active",   email: "sophea@school.edu" },
//   { id: 2, name: "Raksmei Chan",  grade: "9B",  dob: "2011-07-22", gender: "Female", status: "active",   email: "raksmei@school.edu" },
//   { id: 3, name: "Dara Pich",     grade: "11C", dob: "2009-01-05", gender: "Male",   status: "pending",  email: "dara@school.edu" },
//   { id: 4, name: "Sreyleak Hok",  grade: "8A",  dob: "2012-09-18", gender: "Female", status: "active",   email: "sreyleak@school.edu" },
//   { id: 5, name: "Vicheka Tep",   grade: "12B", dob: "2008-11-30", gender: "Male",   status: "inactive", email: "vicheka@school.edu" },
//   { id: 6, name: "Botum Ros",     grade: "10C", dob: "2010-05-12", gender: "Female", status: "active",   email: "botum@school.edu" },
// ];

// export default function StudentPage() {
//   const [search, setSearch] = useState("");
//   const [students] = useState(MOCK_STUDENTS);

//   const filtered = students.filter(s =>
//     s.name.toLowerCase().includes(search.toLowerCase()) ||
//     s.grade.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="animate-in">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Students</h1>
//           <p className="page-subtitle">{filtered.length} students enrolled</p>
//         </div>
//         <button className="btn btn-primary"><Plus size={16} /> Add Student</button>
//       </div>

//       <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
//         <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
//           <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
//           <input className="input" placeholder="Search students..."
//             value={search} onChange={e => setSearch(e.target.value)}
//             style={{ paddingLeft: 36 }} />
//         </div>
//         <button className="btn btn-secondary"><Filter size={15} /> Filter</button>
//       </div>

//       <div className="card" style={{ padding: 0 }}>
//         <div className="table-wrap" style={{ borderRadius: "var(--border-radius)", border: "none" }}>
//           <table>
//             <thead>
//               <tr>
//                 <th>#</th><th>Name</th><th>Grade</th><th>Gender</th>
//                 <th>Email</th><th>Status</th><th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.length === 0 ? (
//                 <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>No students found</td></tr>
//               ) : filtered.map((s, i) => (
//                 <tr key={s.id}>
//                   <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
//                   <td>
//                     <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                       <div style={{
//                         width: 32, height: 32, borderRadius: "50%",
//                         background: "var(--color-primary-light)",
//                         display: "flex", alignItems: "center", justifyContent: "center",
//                         fontWeight: 700, fontSize: 13, color: "var(--color-primary)", flexShrink: 0,
//                       }}>
//                         {s.name.charAt(0)}
//                       </div>
//                       <span style={{ fontWeight: 600 }}>{s.name}</span>
//                     </div>
//                   </td>
//                   <td>{s.grade}</td>
//                   <td>{s.gender}</td>
//                   <td style={{ color: "var(--text-secondary)" }}>{s.email}</td>
//                   <td>
//                     <span className={`badge badge-${s.status === "active" ? "success" : s.status === "pending" ? "warning" : "danger"}`}>
//                       {s.status}
//                     </span>
//                   </td>
//                   <td>
//                     <div style={{ display: "flex", gap: 6 }}>
//                       <button className="btn btn-secondary" style={{ padding: "6px 10px" }}><Edit2 size={14} /></button>
//                       <button className="btn btn-danger"    style={{ padding: "6px 10px" }}><Trash2 size={14} /></button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }
