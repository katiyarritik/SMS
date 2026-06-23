const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, email, course } = req.body;

  const sql =
    "INSERT INTO students(name,email,course) VALUES (?,?,?)";

  db.query(sql, [name, email, course], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Added"
    });
  });
});




router.get("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM students WHERE id = ?",
    [id],
    (err, results) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(results);
    }
  );
});


router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { name, email, course } = req.body;

  db.query(
    "UPDATE students SET name=?, email=?, course=? WHERE id=?",
    [name, email, course, id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Updated"
      });
    }
  );
});




router.delete("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM students WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Deleted"
      });
    }
  );
});


module.exports = router;    