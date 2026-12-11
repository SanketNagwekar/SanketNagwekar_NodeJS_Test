const express = require("express");
const router = express.Router();
const db = require("../config/db");

// 1. ADD STUDENT
router.post("/", (req, res) => {
  let { name, email, course_id } = req.body;

  if (!name || !email || !course_id) {
    return res.json({ message: "All fields are required" });
  }

  db.query(
    "SELECT * FROM courses WHERE course_id = ?",
    [course_id],
    (err, course) => {
      if (err) return res.json({ message: "Database error" });

      if (course.length == 0) {
        return res.json({ message: "Course not found" });
      }

      db.query(
        "INSERT INTO students (name, email, course_id) VALUES (?, ?, ?)",
        [name, email, course_id],
        (err, result) => {
          if (err) {
            if (err.code == "ER_DUP_ENTRY") {
              return res.json({ message: "Email already exists" });
            }
            return res.json({ message: "Error adding student" });
          }

          res.json({ message: "Student added successfully" });
        },
      );
    },
  );
});

// 2. GET ALL STUDENTS
router.get("/", (req, res) => {
  let sql = `
        SELECT students.*, courses.course_name
        FROM students
        JOIN courses
        ON students.course_id = courses.course_id
    `;

  db.query(sql, (err, result) => {
    if (err) return res.json({ message: "Database error" });

    res.json(result);
  });
});

// 3. GET STUDENT BY ID
router.get("/:id", (req, res) => {
  let id = req.params.id;

  db.query(
    `SELECT students.*, courses.course_name
         FROM students
         JOIN courses ON students.course_id = courses.course_id
         WHERE student_id = ?`,
    [id],
    (err, result) => {
      if (err) return res.json({ message: "Database error" });

      if (result.length == 0) {
        return res.json({ message: "Student not found" });
      }

      res.json(result[0]);
    },
  );
});

// 4. UPDATE STUDENT
router.put("/:id", (req, res) => {
  let id = req.params.id;
  let { name, email, course_id } = req.body;

  if (!name || !email || !course_id) {
    return res.json({ message: "All fields are required" });
  }

  db.query(
    "SELECT * FROM courses WHERE course_id = ?",
    [course_id],
    (err, course) => {
      if (err) return res.json({ message: "Database error" });

      if (course.length == 0) {
        return res.json({ message: "Course not found" });
      }

      db.query(
        "UPDATE students SET name = ?, email = ?, course_id = ? WHERE student_id = ?",
        [name, email, course_id, id],
        (err, result) => {
          if (err) {
            if (err.code == "ER_DUP_ENTRY") {
              return res.json({ message: "Email already exists" });
            }
            return res.json({ message: "Database error" });
          }

          if (result.affectedRows == 0) {
            return res.json({ message: "Student not found" });
          }

          res.json({ message: "Student updated successfully" });
        },
      );
    },
  );
});

// 5. DELETE STUDENT
router.delete("/:id", (req, res) => {
  let id = req.params.id;

  db.query("DELETE FROM students WHERE student_id = ?", [id], (err, result) => {
    if (err) return res.json({ message: "Database error" });

    if (result.affectedRows == 0) {
      return res.json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  });
});

module.exports = router;
