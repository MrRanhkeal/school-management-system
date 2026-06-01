const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");
const {logErr} =require("../config/logErr");

//get students
exports.getAll = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "", class_id, status } = req.query;
        const offset = (Number(page) - 1) * Number(limit);

        let where = ["1=1"];
        const vals = [];

        if (search) {
            where.push("(u.name LIKE ? OR u.email LIKE ? OR s.student_id LIKE ?)");
            const like = `%${search}%`;
            vals.push(like, like, like);
        }
        if (class_id) { where.push("s.class_id = ?"); vals.push(class_id); }
        if (status) { where.push("s.status = ?"); vals.push(status); }

        const whereClause = where.join(" AND ");

        const [rows] = await pool.query(
            `SELECT s.*, u.name, u.email, u.avatar,
                c.name AS class_name
                FROM students s
                JOIN users   u ON s.user_id  = u.id
                LEFT JOIN classes c ON s.class_id = c.id
                WHERE ${whereClause}
                ORDER BY s.created_at DESC
                LIMIT ? OFFSET ?`,
            [...vals, Number(limit), offset]
        );

        const [[{ total }]] = await pool.query(
            `SELECT COUNT(*) AS total
                FROM students s JOIN users u ON s.user_id = u.id
                WHERE ${whereClause}`,
            vals
        );

        res.json({ success: true, data: rows, pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) } });
    } catch (err) {
        logErr("students.getAll", err,res);
        // console.error("students.getAll:", err);
        // res.status(500).json({ success: false, message: "Server error." });
    }
};

// Get one
exports.getById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT s.*, u.name, u.email, u.avatar, c.name AS class_name
            FROM students s
            JOIN users u ON s.user_id = u.id
            LEFT JOIN classes c ON s.class_id = c.id
            WHERE s.id = ?`,
            [req.params.id]
        );
        if (!rows.length) return res.status(404).json({ success: false, message: "Student not found." });
        res.json({ success: true, data: rows[0] });
    } catch (err) {
        logErr("students.getById", err,res);
    }
};

// Create student + linked user account 
exports.create = async (req, res) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const {
            name, email, password = "student@1234",
            student_id, class_id, dob, gender,
            phone, address, parent_name, parent_phone,
            enroll_date, status = "active",
        } = req.body;

        if (!name || !email) {
            await conn.rollback();
            return res.status(400).json({ success: false, message: "name and email are required." });
        }

        // Check duplicate email
        const [dup] = await conn.query("SELECT id FROM users WHERE email = ?", [email.toLowerCase()]);
        if (dup.length) {
            await conn.rollback();
            return res.status(409).json({ success: false, message: "Email already in use." });
        }

        const hash = await bcrypt.hash(password, 10);
        const [userRes] = await conn.query(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'student')",
            [name.trim(), email.toLowerCase(), hash]
        );

        const [stuRes] = await conn.query(
            `INSERT INTO students
                (user_id, student_id, class_id, dob, gender, phone, address, parent_name, parent_phone, enroll_date, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userRes.insertId, student_id || null, class_id || null, dob || null, gender || null,
            phone || null, address || null, parent_name || null, parent_phone || null, enroll_date || null, status]
        );

        await conn.commit();

        const [rows] = await pool.query(
            `SELECT s.*, u.name, u.email, c.name AS class_name
                FROM students s JOIN users u ON s.user_id = u.id
                LEFT JOIN classes c ON s.class_id = c.id
                WHERE s.id = ?`,
            [stuRes.insertId]
        );

        res.status(201).json({ success: true, data: rows[0] });
    } catch (err) {
        logErr("students.create", err, res);
        await conn.rollback(); 
    } finally {
        conn.release();
    }
};

//Update
exports.update = async (req, res) => {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();

        const { id } = req.params;
        const {
            name, email, class_id, dob, gender,
            phone, address, parent_name, parent_phone, enroll_date, status,
        } = req.body;

        // Fetch existing student
        const [existing] = await conn.query("SELECT * FROM students WHERE id = ?", [id]);
        if (!existing.length) {
            await conn.rollback();
            return res.status(404).json({ success: false, message: "Student not found." });
        }

        // Update users table
        const userUpdates = [];
        const userVals = [];
        if (name) { userUpdates.push("name = ?"); userVals.push(name.trim()); }
        if (email) { userUpdates.push("email = ?"); userVals.push(email.toLowerCase()); }
        if (userUpdates.length) {
            userVals.push(existing[0].user_id);
            await conn.query(`UPDATE users SET ${userUpdates.join(", ")} WHERE id = ?`, userVals);
        }

        // Update students table
        const stuUpdates = [];
        const stuVals = [];
        const fields = { class_id, dob, gender, phone, address, parent_name, parent_phone, enroll_date, status };
        for (const [k, v] of Object.entries(fields)) {
            if (v !== undefined) { stuUpdates.push(`${k} = ?`); stuVals.push(v); }
        }
        if (stuUpdates.length) {
            stuVals.push(id);
            await conn.query(`UPDATE students SET ${stuUpdates.join(", ")} WHERE id = ?`, stuVals);
        }

        await conn.commit();

        const [rows] = await pool.query(
            `SELECT s.*, u.name, u.email, c.name AS class_name
                FROM students s JOIN users u ON s.user_id = u.id
                LEFT JOIN classes c ON s.class_id = c.id
                WHERE s.id = ?`,
            [id]
        );

        res.json({ success: true, data: rows[0] });
    } catch (err) {
        logErr("students.update", err, res);
        await conn.rollback(); 
    } finally {
        conn.release();
    }
};

//Delete
exports.remove = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT user_id FROM students WHERE id = ?", [req.params.id]);
        if (!rows.length) return res.status(404).json({ success: false, message: "Student not found." });

        // Cascade: deleting the user cascades to the student row
        await pool.query("DELETE FROM users WHERE id = ?", [rows[0].user_id]);
        res.json({ success: true, message: "Student deleted." });
    } catch (err) {
        logErr("students.delete", err, res);
    }
};