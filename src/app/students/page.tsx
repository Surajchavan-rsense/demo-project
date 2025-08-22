"use client";
import React, { useState, useEffect } from "react";
import Loading from "@/app/Loadingicons/loading";

type Student = {
  id: number;
  firstName: string;
  middleName: string;
  lastName: string;
  // any other fields you want
};
export default function AdmittedStudent() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchStudents() {
    try {
      const res = await fetch("http://localhost:4000/students");  
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  }
  fetchStudents();
}, []);

async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    try {
      await fetch(`http://localhost:4000/students/${id}`, {
        method: "DELETE",
      });
      setStudents(students.filter((student) => student.id !== id));
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg p-4">
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b border-r border-gray-300">
                Students
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b border-gray-300">
                View Details
              </th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={2} className="text-center py-4 text-gray-500">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-100">
                  <td className="px-6 py-4 border-b border-r border-gray-300">
                    {student.firstName} {student.middleName} {student.lastName}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-300">
                    <a
                      href={`/students/${student.id}`}
                      className="text-blue-600 hover:underline mr-4"
                    >
                      View/Update
                    </a>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
