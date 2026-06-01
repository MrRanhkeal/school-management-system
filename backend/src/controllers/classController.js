const { pool } = require("../config/db");

// ── List ──────────────────────────────────────────────────────
exports.getAll = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "", teacher_id } = req.query;
        const offset = (Number(page) - 1) * Number(limit);

        let where = ["1=1"];
        const vals = [];

        if (search) { where.push("c.name LIKE ?"); vals.push(`%${search}%`); }
        if (teacher_id) { where.push("c.teacher_id = ?"); vals.push(teacher_id); }

        const whereClause = where.join(" AND ");

        const [rows] = await pool.query(
            `SELECT c.*,
              u.name  AS teacher_name,
              t.subject,
              COUNT(DISTINCT s.id) AS student_count
       FROM classes c
       LEFT JOIN teachers t ON c.teacher_id = t.id
       LEFT JOIN users    u ON t.user_id    = u.id
       LEFT JOIN students s ON s.class_id   = c.id AND s.status = 'active'
       WHERE ${whereClause}
       GROUP BY c.id
       ORDER BY c.created_at DESC
       LIMIT ? OFFSET ?`,
            [...vals, Number(limit), offset]
        );

        const [[{ total }]] = await pool.query(
            `SELECT COUNT(*) AS total FROM classes c WHERE ${whereClause}`,
            vals
        );

        res.json({ success: true, data: rows, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) } });
    } catch (err) {
        console.error("classes.getAll:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Get one ───────────────────────────────────────────────────
exports.getById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT c.*, u.name AS teacher_name, t.subject
       FROM classes c
       LEFT JOIN teachers t ON c.teacher_id = t.id
       LEFT JOIN users    u ON t.user_id    = u.id
       WHERE c.id = ?`,
            [req.params.id]
        );
        if (!rows.length) return res.status(404).json({ success: false, message: "Class not found." });

        const [students] = await pool.query(
            `SELECT s.id, u.name, u.email, s.student_id, s.status
       FROM students s JOIN users u ON s.user_id = u.id
       WHERE s.class_id = ?`,
            [req.params.id]
        );

        res.json({ success: true, data: { ...rows[0], students } });
    } catch (err) {
        console.error("classes.getById:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Create ────────────────────────────────────────────────────
exports.create = async (req, res) => {
    try {
        const { name, grade_level, room, schedule, teacher_id } = req.body;

        if (!name) return res.status(400).json({ success: false, message: "name is required." });

        const [dup] = await pool.query("SELECT id FROM classes WHERE name = ?", [name.trim()]);
        if (dup.length) return res.status(409).json({ success: false, message: "Class name already exists." });

        const [result] = await pool.query(
            "INSERT INTO classes (name, grade_level, room, schedule, teacher_id) VALUES (?, ?, ?, ?, ?)",
            [name.trim(), grade_level || null, room || null, schedule || null, teacher_id || null]
        );

        const [rows] = await pool.query(
            `SELECT c.*, u.name AS teacher_name FROM classes c
       LEFT JOIN teachers t ON c.teacher_id = t.id
       LEFT JOIN users u ON t.user_id = u.id
       WHERE c.id = ?`,
            [result.insertId]
        );

        res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error("classes.create:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Update ────────────────────────────────────────────────────
exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const [existing] = await pool.query("SELECT id FROM classes WHERE id = ?", [id]);
        if (!existing.length) return res.status(404).json({ success: false, message: "Class not found." });

        const { name, grade_level, room, schedule, teacher_id, is_active } = req.body;
        const updates = [];
        const vals = [];
        const fields = { name, grade_level, room, schedule, teacher_id, is_active };

        for (const [k, v] of Object.entries(fields)) {
            if (v !== undefined) { updates.push(`${k} = ?`); vals.push(v); }
        }

        if (!updates.length) return res.status(400).json({ success: false, message: "Nothing to update." });

        vals.push(id);
        await pool.query(`UPDATE classes SET ${updates.join(", ")} WHERE id = ?`, vals);

        const [rows] = await pool.query(
            `SELECT c.*, u.name AS teacher_name FROM classes c
       LEFT JOIN teachers t ON c.teacher_id = t.id
       LEFT JOIN users u ON t.user_id = u.id WHERE c.id = ?`,
            [id]
        );

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        console.error("classes.update:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Delete ────────────────────────────────────────────────────
exports.delete = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT id FROM classes WHERE id = ?", [req.params.id]);
        if (!rows.length) return res.status(404).json({ success: false, message: "Class not found." });
        await pool.query("DELETE FROM classes WHERE id = ?", [req.params.id]);
        res.json({ success: true, message: "Class deleted." });
    } catch (err) {
        console.error("classes.delete:", err);
        res.status(500).json({ success: false, message: "Server error." });
    }
};