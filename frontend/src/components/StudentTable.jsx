import API from "../services/api";

function StudentTable({ students, refreshStudents,setEditingStudent }) {

  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    refreshStudents();
  };

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.course}</td>
            <td>
              <button
  className="btn btn-edit"
  onClick={() => setEditingStudent(student)}
>
  Edit
</button>

<button
  className="btn btn-delete"
  onClick={() => deleteStudent(student.id)}
>
  Delete
</button>

            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;