const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");
const { logErr } = require("../config/logErr");
// ── Helpers ───────────────────────────────────────────────────
const signToken = (user) =>
    jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

const safeUser = (u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: u.avatar,
    is_active: u.is_active,
});

// ── Register ──────────────────────────────────────────────────
exports.register = async (req, res) => {
    try {
        const { name, email, password, role = "teacher" } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "name, email and password are required." });
        }

        // Duplicate check
        const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
        if (existing.length) {
            return res.status(409).json({ success: false, message: "Email already registered." });
        }

        const hash = await bcrypt.hash(password, 10);
        const validRoles = ["admin", "teacher", "student", "parent"];
        const userRole = validRoles.includes(role) ? role : "teacher";

        const [result] = await pool.query(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
            [name.trim(), email.toLowerCase().trim(), hash, userRole]
        );

        const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [result.insertId]);
        const token = signToken(rows[0]);

        res.status(201).json({ success: true, token, user: safeUser(rows[0]) });
    } catch (err) {
        logErr("auth.register", `Registration error: ${err.message}`, res);
        // console.error("register:", err);
        // res.status(500).json({ success: false, message: "Server error during registration." });
    }
};

// ── Login ─────────────────────────────────────────────────────
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required." });
        }

        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email.toLowerCase().trim()]);
        const user = rows[0];

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: "Invalid email or password." });
        }

        if (!user.is_active) {
            return res.status(403).json({ success: false, message: "Account is deactivated." });
        }

        const token = signToken(user);
        res.json({ success: true, token, user: safeUser(user) });
    } catch (err) {
        logErr("authController.login", `Login error: ${err.message}`, res);
        // console.error("login:", err); 
        // res.status(500).json({ success: false, message: "Server error during login." });
    }
};

// ── Logout ────────────────────────────────────────────────────
// JWT is stateless; logout is handled client-side.
// This endpoint exists so the frontend can call it uniformly.
exports.logout = (_req, res) => {
    res.json({ success: true, message: "Logged out successfully." });
};

//get list
exports.getuser = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT id, name, email, role, avatar, is_active, created_at FROM users"); 
        res.json({ success: true, users: rows });
    }
    catch (err) {
        console.error("getuser:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Get profile ───────────────────────────────────────────────
// exports.getProfile = async (req, res) => {
//     try {
//         const [rows] = await pool.query(
//             "SELECT id, name, email, role, avatar, is_active, created_at FROM users WHERE id = ?",
//             [req.user.id]
//         );
//         if (!rows.length) return res.status(404).json({ success: false, message: "User not found." });
//         res.json({ success: true, user: rows[0] });
//     } catch (err) {
//         console.error("getProfile:", err);
//         res.status(500).json({ success: false, message: "Server error." });
//     }
// };

// // ── Update profile ────────────────────────────────────────────
// exports.updateProfile = async (req, res) => {
//     try {
//         const { name, avatar } = req.body;
//         const updates = [];
//         const values = [];

//         if (name) { updates.push("name = ?"); values.push(name.trim()); }
//         if (avatar) { updates.push("avatar = ?"); values.push(avatar); }

//         if (!updates.length) {
//             return res.status(400).json({ success: false, message: "Nothing to update." });
//         }

//         values.push(req.user.id);
//         await pool.query(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, values);

//         const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [req.user.id]);
//         res.json({ success: true, user: safeUser(rows[0]) });
//     } catch (err) {
//         console.error("updateProfile:", err);
//         res.status(500).json({ success: false, message: "Server error." });
//     }
// };

// // ── Change password ───────────────────────────────────────────
// exports.changePassword = async (req, res) => {
//     try {
//         const { currentPassword, newPassword } = req.body;

//         if (!currentPassword || !newPassword) {
//             return res.status(400).json({ success: false, message: "currentPassword and newPassword are required." });
//         }

//         const [rows] = await pool.query("SELECT password FROM users WHERE id = ?", [req.user.id]);
//         const valid = await bcrypt.compare(currentPassword, rows[0].password);
//         if (!valid) {
//             return res.status(401).json({ success: false, message: "Current password is incorrect." });
//         }

//         const hash = await bcrypt.hash(newPassword, 10);
//         await pool.query("UPDATE users SET password = ? WHERE id = ?", [hash, req.user.id]);

//         res.json({ success: true, message: "Password updated successfully." });
//     } catch (err) {
//         console.error("changePassword:", err);
//         res.status(500).json({ success: false, message: "Server error." });
//     }
// };