const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB,
            connectionLimit: 10,
            waitForConnections: true
        })

//users=>
// 1.getAllUsers
async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

//2.getUserById(userId)
async function getUserById(user_id) {
   try{
        const sql="select * from users where user_id=?"
         const [rows] = await db.execute(sql, [user_id])
        return rows[0] || null
    } 
   catch(err) {
        console.log("ERROR:", err)
    }
    
}

//3. getUserByEmail(email)
async function getUserByEmail(email) {
   try{
        const sql="select * from users where user_id=?"
         const [rows] = await db.execute(sql, [email])
        return rows[0] || null
    } 
   catch(err) {
        console.log("ERROR:", err)
    }
    
}
//4.insert 
async function createUsers(name, email, password, phone,
designation, role) {
    try {
        const sql = "insert into users(name, email, password, phone,designation, role) values (?,?,?,?,?,?)"
        const [result] = await db.execute(sql, [name, email, password, phone,designation, role])
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

//5.update user 
async function updateUser(user_id, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name=?, phone=?, designation=? WHERE user_id=?";
        const [result] = await db.execute(sql, [name, phone, designation, user_id]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//6.updateUserStatus
async function updateUserStatus(user_id, status) {
    try {
        const sql = "UPDATE users SET status=? WHERE user_id=?";
        const [result] = await db.execute(sql, [status, user_id]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//7.deleteUser
async function deleteUser(user_id) {
    try {
        const sql = "DELETE FROM users WHERE user_id=?"
        const [result] = await db.execute(sql, [user_id])
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//2. Courses Management=>
//1. getAllCourses()
async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//2.getCourseById
async function getCourseById(course_id) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id=?";
        const [rows] = await db.execute(sql, [course_id]);
        return rows[0] || null;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//3.createCourse
async function createCourse(course_id,course_name, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "INSERT INTO courses(course_id,course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?,?)";

        const [result] = await db.execute(sql, [
            course_id,
            course_name,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ]);

        return result.insertId;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//4.updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours)
async function updateCourse( course_id,courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? WHERE course_id=?";

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            course_id
        ]);

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//5.updateCourseStatus(courseId, status)
async function updateCourseStatus(course_id, status) {
    try {
        const sql = "UPDATE courses SET status=? WHERE course_id=?";
        const [result] = await db.execute(sql, [status, course_id]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//6.deleteCourse(courseId)
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id=?";
        const [result] = await db.execute(sql, [courseId]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//1. getAllModules()
async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//2. getModuleById(moduleId)
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id=?";
        const [rows] = await db.execute(sql, [moduleId]);
        return rows[0] || null;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//3. getModulesByCourse(courseId)
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id=?";
        const [rows] = await db.execute(sql, [courseId]);
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//4. createModule(courseId, moduleName, description, plannedHours)
async function createModule(module_id,courseId, moduleName, description, plannedHours) {
    try {
        const sql = "INSERT INTO modules(module_id,course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?,?)";

        const [result] = await db.execute(sql, [
            module_id,
            courseId,
            moduleName,
            description,
            plannedHours
        ]);

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//5. updateModule(moduleId, moduleName, description, plannedHours)
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "UPDATE modules SET module_name=?, description=?, planned_hours=? WHERE module_id=?";

        const [result] = await db.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ]);

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//6. updateModuleStatus(moduleId, status)
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status=? WHERE module_id=?";
        const [result] = await db.execute(sql, [status, moduleId]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}
//7. deleteModule(moduleId)
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id=?";
        const [result] = await db.execute(sql, [moduleId]);
        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}

//main function 
async function main(){
     try{
    //      const allusers= await getAllUsers()
    //      console.log(allusers)
        
    //      console.log("------------------get User by id-------------------")
    //      const userbyid=await getUserById(4)
    //      if(userbyid != null)
    //         console.log("User Found",userbyid)
    //     else{
    //         console.log("User Not Found")
    //     }
    //     console.log("------------------get User by email-------------------")
    //     const userbyemail=await getUserByEmail("samruddhi123@gmail.com")
    //      if(userbyemail != null)
    //         console.log("User Found",userbyemail)
    //     else{
    //         console.log("User Not Found")
    //     }
        
    //     console.log("------------------insert one row -------------------")
    //     const add =await createUsers("samruddhi","samru@123gmail,com","S@123","1234567890","Administrator","Staff")
    //     console.log("recod added succesfully",add)

        
    //     console.log("------------------update user-------------------");
    //     const update = await updateUser(4, "Samruddhi Powar", "9876543210", "Administrator");
    //     console.log("Record updated successfully", update);

        
    //     console.log("------------------update user status-------------------");
    //     const status = await updateUserStatus(4, "INACTIVE");
    //     console.log("Status updated successfully", status);

     
    //     console.log("------------------delete user-------------------");
    //     const deleted = await deleteUser(4);
    //     console.log("Record deleted successfully", deleted);
    //courses management

// console.log("------------------get all courses-------------------");
// const allcourses = await getAllCourses();
// console.log(allcourses);


// console.log("------------------get course by id-------------------");
// const coursebyid = await getCourseById(1);

// if(coursebyid != null)
//     console.log("Course Found", coursebyid);
// else {
//     console.log("Course Not Found");
// }


// console.log("------------------insert one course-------------------");
// const addcourse = await createCourse(
//     4,
//     "MERN Stack",
//     "Full Stack Web Development",
//     "2026-12-14",
//     "2027-02-14",
//     120
// );
// console.log("Course added successfully. Course ID:", addcourse);


// console.log("------------------update course-------------------");
// const updatecourse = await updateCourse(
//     4,
//     "MERN Stack Development",
//     "Full Stack Development using MERN",
//     "2026-12-14",
//     "2027-02-20",
//     150
// );
// console.log("Course updated successfully", updatecourse);


// console.log("------------------update course status-------------------");
// const status = await updateCourseStatus(4, "Completed");
// console.log("Course status updated successfully", status);


// console.log("------------------delete course-------------------");
// const deleted = await deleteCourse(4);
// console.log("Course deleted successfully", deleted);

//modules management

// console.log("------------------get all modules-------------------");
// const allmodules = await getAllModules();
// console.log(allmodules);


// console.log("------------------get module by id-------------------");
// const modulebyid = await getModuleById(1);

// if(modulebyid != null)
//     console.log("Module Found", modulebyid);
// else {
//     console.log("Module Not Found");
// }


// console.log("------------------get modules by course-------------------");
// const modulesbycourse = await getModulesByCourse(1);
// console.log(modulesbycourse);


// console.log("------------------insert one module-------------------");
// const addmodule = await createModule(
//     7,
//     4,
//     "JavaScript Basics",
//     "Introduction to JavaScript programming",
//     20.50
// );
// console.log("Module added successfully. Module ID:", addmodule);


// console.log("------------------update module-------------------");
// const updatemodule = await updateModule(
//     7,
//     "Advanced JavaScript",
//     "Advanced concepts of JavaScript",
//     30.50
// );
// console.log("Module updated successfully", updatemodule);


// console.log("------------------update module status-------------------");
// const status = await updateModuleStatus(7, "in_progress");
// console.log("Module status updated successfully", status);


console.log("------------------delete module-------------------");
const deletedmodule = await deleteModule(7);
console.log("Module deleted successfully", deletedmodule);

     }
    catch(err){
         console.log("Error:",err)
   }
   finally{
    await db.end()
   }
}



main()