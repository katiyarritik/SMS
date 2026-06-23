
const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());




app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    service: "Student Management Backend"
  });
});




const morgan = require("morgan");

app.use(morgan("dev"));


const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const attendanceRoutes =
  require("./routes/attendanceRoutes");
app.use(
  "/api/attendance",
  attendanceRoutes
);


const resultRoutes =
  require("./routes/resultRoutes");
app.use(
  "/api/results",
  resultRoutes
);


const dashboardRoutes =
  require("./routes/dashboardRoutes");

app.use(
  "/api/dashboard",
  dashboardRoutes
);






app.listen(5000, () => {
  console.log("Server running on port 5000");
});