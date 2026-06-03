// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { Eye, EyeOff, UserPlus } from "lucide-react";
// import { useAuth } from "../context/AuthContext.jsx";
// import config from "../../config.js";

// export default function RegisterPage() {
//   const navigate = useNavigate();
//   const { register, error, setError } = useAuth();
//   const [form, setForm]       = useState({ name: "", email: "", password: "", role: "teacher" });
//   const [showPwd, setShowPwd] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setError(null);
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const result = await register(form);
//     setLoading(false);
//     if (result.success) navigate(config.routes.dashboard);
//   };

//   return (
//     <div style={{
//       minHeight: "100vh",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       background: "var(--bg-base)",
//       padding: 24,
//     }}>
//       <div className="card animate-in" style={{ width: "100%", maxWidth: 420 }}>
//         <div style={{ textAlign: "center", marginBottom: 32 }}>
//           <div style={{
//             width: 48, height: 48, background: "var(--color-primary)",
//             borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
//             fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "#fff",
//             margin: "0 auto 16px",
//           }}>E</div>
//           <h1 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>Create account</h1>
//           <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 6 }}>Join EduManage today</p>
//         </div>

//         {error && (
//           <div style={{
//             background: "var(--color-danger-light)", color: "var(--color-danger)",
//             padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 20,
//           }}>{error}</div>
//         )}

//         <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//           <div>
//             <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Full Name</label>
//             <input className="input" type="text" name="name" placeholder="John Smith"
//               value={form.name} onChange={handleChange} required />
//           </div>
//           <div>
//             <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email</label>
//             <input className="input" type="email" name="email" placeholder="you@school.edu"
//               value={form.email} onChange={handleChange} required />
//           </div>
//           <div>
//             <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Role</label>
//             <select className="input" name="role" value={form.role} onChange={handleChange}>
//               <option value="admin">Administrator</option>
//               <option value="teacher">Teacher</option>
//               <option value="student">Student</option>
//             </select>
//           </div>
//           <div>
//             <label style={{ fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Password</label>
//             <div style={{ position: "relative" }}>
//               <input className="input" type={showPwd ? "text" : "password"} name="password"
//                 placeholder="••••••••" value={form.password} onChange={handleChange}
//                 required style={{ paddingRight: 44 }} />
//               <button type="button" onClick={() => setShowPwd(!showPwd)} style={{
//                 position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
//                 background: "transparent", color: "var(--text-muted)", padding: 2,
//                 display: "flex", alignItems: "center",
//               }}>
//                 {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
//               </button>
//             </div>
//           </div>
//           <button type="submit" className="btn btn-primary" disabled={loading}
//             style={{ width: "100%", justifyContent: "center", height: 44, marginTop: 4 }}>
//             {loading ? <span className="spinner" /> : <><UserPlus size={16} /> Create Account</>}
//           </button>
//         </form>

//         <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-secondary)", marginTop: 24 }}>
//           Already have an account?{" "}
//           <Link to={config.routes.login} style={{ color: "var(--color-primary)", fontWeight: 600 }}>Sign in</Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import config from "../../config.js";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, error, setError } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "teacher",
  });

  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError(null);
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    if (!form.name || !form.email || !form.password) {
      setError("Name, email and password are required.");
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email.");
      return false;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const result = await register({
        name: form.name.trim(),
        email: form.email.toLowerCase().trim(),
        password: form.password,
        role: form.role,
      });

      if (result.success) {
        navigate(config.routes.dashboard);
      } else {
        setError(result.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Register error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg-base)",
        padding: 24,
      }}
    >
      <div className="card animate-in" style={{ width: "100%", maxWidth: 420 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 48,
              height: 48,
              background: "var(--color-primary)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 22,
              color: "#fff",
              margin: "0 auto 16px",
            }}
          >
            E
          </div>

          <h1 style={{ fontSize: 24, fontWeight: 700 }}>
            Create account
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 6 }}>
            Join EduManage today
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              background: "var(--color-danger-light)",
              color: "var(--color-danger)",
              padding: "10px 14px",
              borderRadius: 8,
              fontSize: 13,
              marginBottom: 20,
            }}
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {/* Name */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              Full Name
            </label>
            <input
              className="input"
              type="text"
              name="name"
              placeholder="Input your name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              Email
            </label>
            <input
              className="input"
              type="email"
              name="email"
              placeholder="@gmail.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {/* Role */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              Role
            </label>
            <select
              className="input"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="admin">Administrator</option>
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
              <option value="parent">Parent</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              Password
            </label>

            <div style={{ position: "relative" }}>
              <input
                className="input"
                type={showPwd ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                style={{ paddingRight: 44 }}
              />

              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  padding: 2,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{
              width: "100%",
              justifyContent: "center",
              height: 44,
              marginTop: 4,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? (
              <span className="spinner" />
            ) : (
              <>
                <UserPlus size={16} /> Create Account
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "var(--text-secondary)",
            marginTop: 24,
          }}
        >
          Already have an account?{" "}
          <Link
            to={config.routes.login}
            style={{ color: "var(--color-primary)", fontWeight: 600 }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}