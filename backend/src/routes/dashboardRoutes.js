const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/stats", async (req, res) => {
  try {

    const [students] = await db
      .promise()
      .query("SELECT COUNT(*) AS totalStudents FROM students");

    const [attendance] = await db
      .promise()
      .query("SELECT COUNT(*) AS totalAttendance FROM attendance");

    const [results] = await db
      .promise()
      .query("SELECT COUNT(*) AS totalResults FROM results");

    const [highest] = await db
      .promise()
      .query("SELECT MAX(marks) AS highestMarks FROM results");

    res.json({
      totalStudents: students[0].totalStudents,
      totalAttendance: attendance[0].totalAttendance,
      totalResults: results[0].totalResults,
      highestMarks: highest[0].highestMarks || 0
    });

  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
});

module.exports = router;