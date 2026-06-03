/**
 * Migration runner
 * Usage: node src/config/migrate.js
 *
 * Reads schema.sql and executes each statement against the configured DB.
 */

require("dotenv").config({ path: `${__dirname}/../.env` });

const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

async function migrate() {
    const schemaPath = path.join(__dirname, "schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf8");

    // Split on semicolons, drop empty lines
    const statements = sql
        .split(";")
        .map(s => s.trim())
        .filter(s => s.length > 0 && !s.startsWith("--"));

    let conn;
    try {
        conn = await mysql.createConnection({
            host: process.env.DB_HOST || "localhost",
            port: Number(process.env.DB_PORT) || 3307,
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASSWORD || "",
            multipleStatements: true,
        });

        console.log("🔄  Running migrations…");

        for (const stmt of statements) {
            try {
                await conn.query(stmt);
                // Print first 60 chars as a progress hint
                const preview = stmt.replace(/\s+/g, " ").slice(0, 60);
                console.log(`  ✔  ${preview}…`);
            } catch (err) {
                // Duplicate key / already-applied statements are non-fatal
                if (err.code === "ER_DUP_ENTRY" || err.code === "ER_TABLE_EXISTS_ERROR") {
                    console.warn(`  ⚠  Skipped (already applied): ${err.message}`);
                } else {
                    throw err;
                }
            }
        }

        console.log("\n✅  Migration complete.");
    } catch (err) {
        console.error("❌  Migration failed:", err.message);
        process.exit(1);
    } finally {
        if (conn) await conn.end();
    }
}

migrate();