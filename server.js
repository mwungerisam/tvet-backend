const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Database connection configuration
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Add your password if you have one
  database: "tvet_system"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database");
});

// Root Endpoint
app.get("/", (req, res) => {
  res.json({ message: "TVET Student Course Registration API is running" });
});

// --- STUDENT ENDPOINTS ---

// POST /students -> Register a student [cite: 42]
app.post("/students", (req, res) => {
  const { full_name, email } = req.body;
  if (!full_name || !email) {
    return res.status(400).json({ message: "Full name and email are required" });
  }
  const sql = "INSERT INTO students (full_name, email) VALUES (?, ?)";
  db.query(sql, [full_name, email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Student registered successfully", id: result.insertId });
  });
});

// GET /students -> List all students [cite: 43]
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// --- COURSE ENDPOINTS ---

// POST /courses -> Add a course [cite: 44]
app.post("/courses", (req, res) => {
  const { course_name, course_code } = req.body;
  if (!course_name || !course_code) {
    return res.status(400).json({ message: "Course name and code are required" });
  }
  const sql = "INSERT INTO courses (course_name, course_code) VALUES (?, ?)";
  db.query(sql, [course_name, course_code], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Course added successfully", id: result.insertId });
  });
});

// GET /courses -> List all courses [cite: 46]
app.get("/courses", (req, res) => {
  db.query("SELECT * FROM courses", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// --- ENROLLMENT ENDPOINTS ---

// POST /enrollments -> Enroll student in a course [cite: 47]
app.post("/enrollments", (req, res) => {
  const { student_id, course_id } = req.body;
  if (!student_id || !course_id) {
    return res.status(400).json({ message: "Student ID and Course ID are required" });
  }
  const sql = "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)";
  db.query(sql, [student_id, course_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Student enrolled successfully" });
  });
});

// GET /enrollments -> View all enrollments with details [cite: 48]
app.get("/enrollments", (req, res) => {
  const sql = `
    SELECT 
      enrollments.id AS enrollment_id,
      students.full_name AS student_name,
      courses.course_name AS course_name,
      enrollments.enrollment_date
    FROM enrollments
    JOIN students ON enrollments.student_id = students.id
    JOIN courses ON enrollments.course_id = courses.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});