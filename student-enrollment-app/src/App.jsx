import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {

  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    studentName: "",
    programme: "",
    enrollmentStatus: "Active"
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const response = await getStudents();
    setStudents(response.data);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createStudent(form);

    setForm({
      studentName: "",
      programme: "",
      enrollmentStatus: "Active"
    });

    loadStudents();
  };

  const handleToggleStatus = async (student) => {
    const newStatus =
      student.enrollmentStatus === "Active" ? "Pending" : "Active";

    await updateStudent(student.id, {
      ...student,
      enrollmentStatus: newStatus
    });

    loadStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-8">
        Student Enrollment Management System
      </h1>

      <div className="bg-white shadow rounded p-6 mb-6">

        <h2 className="text-2xl font-semibold mb-4">
          Register Student
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Student Name"
            className="border p-2 w-full"
          />

          <input
            name="programme"
            value={form.programme}
            onChange={handleChange}
            placeholder="Programme"
            className="border p-2 w-full"
          />

          <select
            name="enrollmentStatus"
            value={form.enrollmentStatus}
            onChange={handleChange}
            className="border p-2 w-full"
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Register Student
          </button>

        </form>

      </div>

      <div className="bg-white shadow rounded p-6">

        <h2 className="text-2xl font-semibold mb-4">
          Student List
        </h2>

        <table className="w-full border">

          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Student Name</th>
              <th className="border p-2">Programme</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>

            {students.map(student => (
              <tr key={student.id}>

                <td className="border p-2">
                  {student.studentName}
                </td>

                <td className="border p-2">
                  {student.programme}
                </td>

                <td className="border p-2">
                  <span
                    className={
                      student.enrollmentStatus === "Active"
                        ? "text-green-600 font-bold"
                        : "text-orange-500 font-bold"
                    }
                  >
                    {student.enrollmentStatus}
                  </span>
                </td>

                <td className="border p-2 space-x-2">

                  <button
                    onClick={() => handleToggleStatus(student)}
                    className="bg-yellow-400 px-2 py-1 rounded text-white"
                  >
                    Toggle
                  </button>

                  <button
                    onClick={() => handleDelete(student.id)}
                    className="bg-red-500 px-2 py-1 rounded text-white"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;