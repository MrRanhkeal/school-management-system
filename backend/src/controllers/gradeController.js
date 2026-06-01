const {pool} = require('../config/db');

// Add Grade
exports.addGrade = async (req, res) => {
    try {
        const { student_id, class_id, grade } = req.body;
        if (!student_id || !class_id || grade === undefined) {
            return res.status(400).json({ success: false, message: "student_id, class_id and grade are required." });
        }
        const [result] = await pool.query(
            "INSERT INTO grades (student_id, class_id, grade) VALUES (?, ?, ?)",
            [student_id, class_id, grade]
        );
        res.status(201).json({ success: true, message: "Grade added." });
    }
    catch (err) {
        console.error("addGrade:", err);
        res.status(500).json({ success: false, message: "Server error while adding grade." });
    }
};

// Get Grades
exports.getGrades = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT g.id, g.student_id, s.name AS student_name, g.class_id, c.name AS class_name, g.grade FROM grades g JOIN students s ON g.student_id = s.id JOIN classes c ON g.class_id = c.id"
        );
        res.json({ success: true, grades: rows });
    }
    catch (err) {
        console.error("getGrades:", err);
        res.status(500).json({ success: false, message: "Server error while fetching grades." });
    }
};

// Get Grade Report for a Student
exports.report = async (req, res) => {
    try {
        const student_id = req.params.student_id;
        const [rows] = await pool.query(
            "SELECT c.name AS class_name, g.grade FROM grades g JOIN classes c ON g.class_id = c.id WHERE g.student_id = ?",
            [student_id]
        );
        res.json({ success: true, report: rows });
    }
    catch (err) {
        console.error("report:", err);
        res.status(500).json({ success: false, message: "Server error while fetching grade report." });
    }
};