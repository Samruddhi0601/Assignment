
// Users Management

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

// 1. getAllUsers()
async function getAllUsers() {
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
}

// 2. getUserById(userId)
async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?",
        [userId]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 3. getUserByEmail(email)
async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );
    return rows.length > 0 ? rows[0] : null;
}

// 4. createUser(name, email, password, phone, designation, role)
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await db.execute(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    );
    return result.insertId;
}

// 5. updateUser(userId, name, phone, designation)
async function updateUser(userId, name, phone, designation) {
    const [result] = await db.execute(
        `UPDATE users
         SET name = ?, phone = ?, designation = ?
         WHERE user_id = ?`,
        [name, phone, designation, userId]
    );
    return result.affectedRows;
}

// 6. updateUserStatus(userId, status)
async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status = ? WHERE user_id = ?",
        [status, userId]
    );
    return result.affectedRows;
}

// 7. deleteUser(userId)
async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE user_id = ?",
        [userId]
    );
    return result.affectedRows;
}

// Main function
async function main() {
    try {
        await connectDB();

        console.log("All Users:", await getAllUsers());

        // Test other functions when required:
        // console.log(await getUserById(1));
        // console.log(await getUserByEmail("test@gmail.com"));
        // console.log(await createUser("Rahul", "rahul@gmail.com", "123456", "9876543210", "Developer", "STAFF"));
        // console.log(await updateUser(1, "Rahul Patil", "9876543210", "Manager"));
        // console.log(await updateUserStatus(1, "ACTIVE"));
        // console.log(await deleteUser(1));

    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        if (db) await db.end();
    }
}

main();
