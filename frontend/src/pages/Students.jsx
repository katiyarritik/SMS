import { useEffect, useState } from "react";
import API from "../services/api";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";
import "../App.css";



function Students() {
  const [students, setStudents] = useState([]);

  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
   <div className="container">

  <div className="header">
    <h1>🎓 Student Management System</h1>
    <p>Cloud Native DevOps Project</p>
  </div>

  <div className="dashboard">
    <div className="stat-card">
      <h2>{students.length}</h2>
      <p>Total Students</p>
    </div>
  </div>

  <div className="card">
    <StudentForm
      refreshStudents={fetchStudents}
      editingStudent={editingStudent}
      setEditingStudent={setEditingStudent}
    />
  </div>

  <div className="card">
    <StudentTable
      students={students}
      refreshStudents={fetchStudents}
      setEditingStudent={setEditingStudent}
    />
  </div>

</div>
  );
}

export default Students;