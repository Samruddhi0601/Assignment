
// Modules Management

const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// Database connection
let db;

async function connectDB() {
    db = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_APPDB
    });

    console.log("Database connected successfully!");
}

// 1. getAllModules()
async function getAllModules() {
    const [rows] = await db.execute("SELECT * FROM modules");
    return rows;
}

// 2. getModuleById(moduleId)
async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE module_id = ?",
        [moduleId]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 3. getModulesByCourse(courseId)
async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id = ?",
        [courseId]
    );
    return rows;
}

// 4. createModule(courseId, moduleName, description, plannedHours)
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );
    return result.insertId;
}

// 5. updateModule(moduleId, moduleName, description, plannedHours)
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.execute(
        `UPDATE modules
         SET module_name = ?, description = ?, planned_hours = ?
         WHERE module_id = ?`,
        [moduleName, description, plannedHours, moduleId]
    );
    return result.affectedRows;
}

// 6. updateModuleStatus(moduleId, status)
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status = ? WHERE module_id = ?",
        [status, moduleId]
    );
    return result.affectedRows;
}

// 7. deleteModule(moduleId)
async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE module_id = ?",
        [moduleId]
    );
    return result.affectedRows;
}

// Main function
async function main() {
    try {
        await connectDB();

        console.log("All Modules:", await getAllModules());

        // Test other functions when required:
        // console.log(await getModuleById(1));
        // console.log(await getModulesByCourse(1));
        // console.log(await createModule(1, "React Basics", "Introduction to React", 20));
        // console.log(await updateModule(1, "Advanced React", "React concepts", 25));
        // console.log(await updateModuleStatus(1, "ACTIVE"));
        // console.log(await deleteModule(1));

    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        if (db) await db.end();
    }
}

main();
