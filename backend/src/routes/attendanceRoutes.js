const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all attendance
router.get("/", (req, res) => {
  db.query(
    `
    SELECT a.*, s.name
    FROM attendance a
    JOIN students s
    ON a.student_id = s.id
    `,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

// Add attendance
router.post("/", (req, res) => {
  const { student_id, attendance_date, status } = req.body;

  db.query(
    `
    INSERT INTO attendance
    (student_id, attendance_date, status)
    VALUES (?, ?, ?)
    `,
    [student_id, attendance_date, status],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Attendance Added"
      });
    }
  );
});

module.exports = router;