
// Courses Management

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

// 1. getAllCourses()
async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

// 2. getCourseById(courseId)
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?",
        [courseId]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 3. createCourse(courseName, description, startDate, endDate, totalPlannedHours)
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
}

// 4. updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours)
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `UPDATE courses
         SET course_name = ?,
             description = ?,
             start_date = ?,
             end_date = ?,
             total_planned_hours = ?
         WHERE course_id = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );
    return result.affectedRows;
}

// 5. updateCourseStatus(courseId, status)
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );
    return result.affectedRows;
}

// 6. deleteCourse(courseId)
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?",
        [courseId]
    );
    return result.affectedRows;
}

// 7. getCoursesByStatus(status)
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );
    return rows;
}

// Main function
async function main() {
    try {
        await connectDB();

        console.log("All Courses:", await getAllCourses());

        // Test other functions when required:
        // console.log(await getCourseById(1));
        // console.log(await createCourse("MERN Stack", "Full Stack Development", "2026-12-23", "2027-03-23", 120));
        // console.log(await updateCourse(1, "Advanced MERN", "Full Stack Development", "2026-12-23", "2027-03-23", 150));
        // console.log(await updateCourseStatus(1, "ACTIVE"));
        // console.log(await deleteCourse(1));
        // console.log(await getCoursesByStatus("ACTIVE"));

    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        if (db) await db.end();
    }
}

main();
