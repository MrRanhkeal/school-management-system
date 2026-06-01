const { pool } = require('../config/db');

//Mark Attendance
exports.markAttendance = async (req, res) => {
    try {
        const { student_id, date, status } = req.body; 
        if (!student_id || !date || !status) {
            return res.status(400).json({ success: false, message: "student_id, date and status are required." });
        }  
        const [result] = await pool.query(
            "INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)",
            [student_id, date, status]
        );
        res.status(201).json({ success: true, message: "Attendance marked." });
    } catch (err) {
        console.error("markAttendance:", err);
        res.status(500).json({ success: false, message: "Server error while marking attendance." });
    }
};

// Get Attendance
exports.getAttendance = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT a.id, a.student_id, s.name AS student_name, a.date, a.status FROM attendance a JOIN students s ON a.student_id = s.id"
        );
        res.json({ success: true, attendance: rows });
    } catch (err) {
        console.error("getAttendance:", err);
        res.status(500).json({ success: false, message: "Server error while fetching attendance." });
    }
};