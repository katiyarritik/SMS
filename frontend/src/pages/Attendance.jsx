import { useEffect, useState } from "react";
import API from "../services/api";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    attendance_date: "",
    status: "Present"
  });

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  const fetchAttendance = async () => {
    const res = await API.get("/attendance");
    setAttendance(res.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/attendance", formData);

    setFormData({
      student_id: "",
      attendance_date: "",
      status: "Present"
    });

    fetchAttendance();
  };

  return (
    <div className="container">
      <h1>📅 Attendance Management</h1>

      <div className="card">
        <form onSubmit={handleSubmit} className="form-group">

          <select
            value={formData.student_id}
            onChange={(e) =>
              setFormData({
                ...formData,
                student_id: e.target.value
              })
            }
          >
            <option value="">Select Student</option>

            {students.map((student) => (
              <option
                key={student.id}
                value={student.id}
              >
                {student.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={formData.attendance_date}
            onChange={(e) =>
              setFormData({
                ...formData,
                attendance_date: e.target.value
              })
            }
          />

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value
              })
            }
          >
            <option>Present</option>
            <option>Absent</option>
          </select>

          <button
            className="btn btn-primary"
            type="submit"
          >
            Save Attendance
          </button>
        </form>
      </div>

      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((record) => (
              <tr key={record.id}>
                <td>{record.name}</td>
                <td>{record.attendance_date}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>

          
        </table>
      </div>
    </div>
  );
}

export default Attendance;