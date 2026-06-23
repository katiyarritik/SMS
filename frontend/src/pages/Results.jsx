import { useEffect, useState } from "react";
import API from "../services/api";

function Results() {
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    subject: "",
    marks: ""
  });

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  const fetchResults = async () => {
    const res = await API.get("/results");
    setResults(res.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchResults();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/results", formData);

    setFormData({
      student_id: "",
      subject: "",
      marks: ""
    });

    fetchResults();
  };

  const getGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    return "D";
  };

  return (
    <div className="container">
      <h1>📚 Results Management</h1>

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
            type="text"
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({
                ...formData,
                subject: e.target.value
              })
            }
          />

          <input
            type="number"
            placeholder="Marks"
            value={formData.marks}
            onChange={(e) =>
              setFormData({
                ...formData,
                marks: e.target.value
              })
            }
          />

          <button
            className="btn btn-primary"
            type="submit"
          >
            Save Result
          </button>
        </form>
      </div>

      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result) => (
              <tr key={result.id}>
                <td>{result.name}</td>
                <td>{result.subject}</td>
                <td>{result.marks}</td>
                <td>{getGrade(result.marks)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Results;