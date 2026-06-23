import { useState } from "react";
import API from "../services/api";
import { useEffect } from "react";

function StudentForm({ refreshStudents,editingStudent,setEditingStudent }) {


  useEffect(() => {
  if (editingStudent) {
    setStudent(editingStudent);
  }
}, [editingStudent]);


  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (editingStudent) {
    await API.put(
      `/students/${editingStudent.id}`,
      student
    );

    setEditingStudent(null);
  } else {
    await API.post("/students", student);
  }

  setStudent({
    name: "",
    email: "",
    course: ""
  });

  refreshStudents();
};

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <button className="btn">
  {editingStudent ? "Update Student" : "Add Student"}
</button>
    </form>
  );
}

export default StudentForm;