const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");

// ── List ──────────────────────────────────────────────────────
exports.getAll = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "", subject } = req.query;
        const offset = (Number(page) - 1) * Number(limit);

        let where = ["1=1"];
        const vals = [];

        if (search) {
            where.push("(u.name LIKE ? OR u.email LIKE ? OR t.employee_id LIKE ?)");
            const like = `%${search}%`;
            vals.push(like, like, like);
        }
        if (subject) { where.push("t.subject LIKE ?"); vals.push(`%${subject}%`); }

        const whereClause = where.join(" AND ");

        const [rows] = await pool.query(
            `SELECT t.*, u.name, u.email, u.avatar,
              COUNT(DISTINCT c.id) AS class_count
       FROM teachers t
       JOIN users u ON t.user_id = u.id
       LEFT JOIN classes c ON c.teacher_id = t.id
       WHERE ${whereClause}
       GROUP BY t.id
       ORDER BY t.created_at DESC
       LIMIT ? OFFSET ?`,
            [...vals, Number(limit), offset]
        );

        const [[{ total }]] = await pool.query(
            `SELECT COUNT(*) AS total FROM teachers t JOIN users u ON t.user_id = u.id WHERE ${whereClause}`,
            vals
        );

        res.json({ success: true, data: rows, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) } });
    } catch (err) {
        console.error("teachers.getAll:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Get one ───────────────────────────────────────────────────
exports.getById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT t.*, u.name, u.email, u.avatar
       FROM teachers t JOIN users u ON t.user_id = u.id WHERE t.id = ?`,
            [req.params.id]
        );
        if (!rows.length) return res.status(404).json({ success: false, message: "Teacher not found." });

        const [classes] = await pool.query(
            "SELECT id, name, grade_level, room, schedule FROM classes WHERE teacher_id = ?",
            [req.params.id]
        );

        res.json({ success: true, data: { ...rows[0], classes } });
    } catch (err) {
        console.error("teachers.getById:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Create ────────────────────────────────────────────────────
exports.create = async (req, res) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const {
            name, email, password = "Teacher@1234",
            employee_id, subject, phone, address, hire_date,
        } = req.body;

        if (!name || !email) {
            await conn.rollback();
            return res.status(400).json({ success: false, message: "name and email are required." });
        }

        const [dup] = await conn.query("SELECT id FROM users WHERE email = ?", [email.toLowerCase()]);
        if (dup.length) {
            await conn.rollback();
            return res.status(409).json({ success: false, message: "Email already in use." });
        }

        const hash = await bcrypt.hash(password, 10);
        const [userRes] = await conn.query(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'teacher')",
            [name.trim(), email.toLowerCase(), hash]
        );

        const [tchRes] = await conn.query(
            "INSERT INTO teachers (user_id, employee_id, subject, phone, address, hire_date) VALUES (?, ?, ?, ?, ?, ?)",
            [userRes.insertId, employee_id || null, subject || null, phone || null, address || null, hire_date || null]
        );

        await conn.commit();

        const [rows] = await pool.query(
            "SELECT t.*, u.name, u.email FROM teachers t JOIN users u ON t.user_id = u.id WHERE t.id = ?",
            [tchRes.insertId]
        );

        res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
        await conn.rollback();
        console.error("teachers.create:", err);
        res.status(500).json({ success: false, message: "Server error." });
    } finally {
        conn.release();
    }
};

// ── Update ────────────────────────────────────────────────────
exports.update = async (req, res) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const { id } = req.params;
        const [existing] = await conn.query("SELECT * FROM teachers WHERE id = ?", [id]);
        if (!existing.length) {
            await conn.rollback();
            return res.status(404).json({ success: false, message: "Teacher not found." });
        }

        const { name, email, employee_id, subject, phone, address, hire_date } = req.body;

        if (name || email) {
            const userUpdates = [];
            const userVals = [];
            if (name) { userUpdates.push("name = ?"); userVals.push(name.trim()); }
            if (email) { userUpdates.push("email = ?"); userVals.push(email.toLowerCase()); }
            userVals.push(existing[0].user_id);
            await conn.query(`UPDATE users SET ${userUpdates.join(", ")} WHERE id = ?`, userVals);
        }

        const tchUpdates = [];
        const tchVals = [];
        const fields = { employee_id, subject, phone, address, hire_date };
        for (const [k, v] of Object.entries(fields)) {
            if (v !== undefined) { tchUpdates.push(`${k} = ?`); tchVals.push(v); }
        }
        if (tchUpdates.length) {
            tchVals.push(id);
            await conn.query(`UPDATE teachers SET ${tchUpdates.join(", ")} WHERE id = ?`, tchVals);
        }

        await conn.commit();

        const [rows] = await pool.query(
            "SELECT t.*, u.name, u.email FROM teachers t JOIN users u ON t.user_id = u.id WHERE t.id = ?",
            [id]
        );

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        await conn.rollback();
        console.error("teachers.update:", err);
        res.status(500).json({ success: false, message: "Server error." });
    } finally {
        conn.release();
    }
};

// ── Delete ────────────────────────────────────────────────────
exports.delete = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT user_id FROM teachers WHERE id = ?", [req.params.id]);
        if (!rows.length) return res.status(404).json({ success: false, message: "Teacher not found." });
        await pool.query("DELETE FROM users WHERE id = ?", [rows[0].user_id]);
        res.json({ success: true, message: "Teacher deleted." });
    } catch (err) {
        console.error("teachers.delete:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};