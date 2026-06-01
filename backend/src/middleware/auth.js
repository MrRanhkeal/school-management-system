const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

/**
 * authenticate
 * Validates the Bearer JWT, attaches `req.user` if valid.
 */
async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization || "";
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "No token provided." });
        }

        const token = authHeader.slice(7);
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            const msg = err.name === "TokenExpiredError" ? "Token expired." : "Invalid token.";
            return res.status(401).json({ success: false, message: msg });
        }

        // Verify user still exists and is active
        const [rows] = await pool.query(
            "SELECT id, name, email, role, is_active FROM users WHERE id = ?",
            [decoded.id]
        );

        if (!rows.length || !rows[0].is_active) {
            return res.status(401).json({ success: false, message: "Account not found or deactivated." });
        }

        req.user = rows[0];
        next();
    } catch (err) {
        console.error("Auth middleware error:", err);
        res.status(500).json({ success: false, message: "Authentication error." });
    }
}

/**
 * authorize(...roles)
 * Role-based access control — call after authenticate.
 *
 * Example: router.get("/admin-only", authenticate, authorize("admin"), handler)
 */
function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user?.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required role: ${roles.join(" or ")}.`,
            });
        }
        next();
    };
}

module.exports = { authenticate, authorize };