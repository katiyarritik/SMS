import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAttendance: 0,
    totalResults: 0,
    highestMarks: 0
  });

  const fetchStats = async () => {
    try {
      const res = await API.get("/dashboard/stats");
      setStats(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="container">

      <h1>📊 Dashboard</h1>

      <div className="dashboard">

        <div className="stat-card">
          <h2>{stats.totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="stat-card">
          <h2>{stats.totalAttendance}</h2>
          <p>Attendance Records</p>
        </div>

        <div className="stat-card">
          <h2>{stats.totalResults}</h2>
          <p>Results Published</p>
        </div>

        <div className="stat-card">
          <h2>{stats.highestMarks}</h2>
          <p>Highest Marks</p>
        </div>

        

      </div>

    </div>
  );
}

export default Dashboard;