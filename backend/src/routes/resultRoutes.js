const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  db.query(
    `
    SELECT r.*, s.name
    FROM results r
    JOIN students s
    ON r.student_id = s.id
    `,
    (err, results) => {
      if (err) return res.status(500).json(err);

      res.json(results);
    }
  );
});

router.post("/", (req, res) => {

  const {
    student_id,
    subject,
    marks
  } = req.body;

  db.query(
    `
    INSERT INTO results
    (student_id, subject, marks)
    VALUES (?, ?, ?)
    `,
    [student_id, subject, marks],
    (err, result) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Result Added"
      });
    }
  );
});

module.exports = router;