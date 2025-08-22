"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Student = {
  id?: number;
  program: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  mobileNumber: string;
  registrationYear: string;
  admitTo: string;
  admissionDate: string;
  admissionType: string;
  email: string;
};

export default function UpdateStudent() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudent() {
      try {
        const res = await fetch(`http://localhost:4000/students/${id}`);
        const data = await res.json();
        setStudent(data);
      } catch (error) {
        console.error("Error fetching student:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStudent();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!student) return;
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    try {
      await fetch(`http://localhost:4000/students/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      alert("Student updated successfully!");
      router.push("/students"); // go back to list
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!student) return <p>Student not found</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Update Student</h1>

        {/* Program */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Program<span className="text-red-500">*</span>
          </label>
          <select
            name="program"
            value={student.program}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
            required
          >
            <option value="">Select a program</option>
            <option value="civil">Civil</option>
            <option value="mechanical">Mechanical</option>
            <option value="electrical">Electrical</option>
            <option value="computer">Computer</option>
            <option value="entc">ENTC</option>
            <option value="diploma">Diploma</option>
          </select>
        </div>

        {/* First Name */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            First Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={student.firstName}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* Middle Name */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Middle Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="middleName"
            value={student.middleName}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Last Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={student.lastName}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* gender */}
        <div>
          <label className="block mb-1 text-sm font-medium">gender</label>
          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* email */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            email<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="email"
            value={student.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Mobile Number
          </label>
          <input
            type="tel"
            name="mobileNumber"
            value={student.mobileNumber}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            pattern="[0-9]{10}"
            placeholder="1234567890"
          />
        </div>

        {/* Registration Year */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Registration Year
          </label>
          <select
            name="registrationYear"
            value={student.registrationYear}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          >
            <option value="">Select Registration Year</option>
            {Array.from({ length: 10 }, (_, i) => {
              const year = 2025 - i;
              return (
                <option key={year} value={year}>
                  {year}
                </option>
              );
            })}
          </select>
        </div>

        {/* Admit To */}
        <div>
          <label className="block mb-1 text-sm font-medium">Admit To</label>
          <select
            name="admitTo"
            value={student.admitTo}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          >
            <option value="">Select From Dropdown</option>
            <option value="firstyear">First Year</option>
            <option value="secoundyear">Second Year</option>
          </select>
        </div>

        {/* Admission Date */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Date of Admission
          </label>
          <input
            type="date"
            name="admissionDate"
            value={student.admissionDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Admission Type */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Type Of Admission
          </label>
          <select
            name="admissionType"
            value={student.admissionType}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          >
            <option value="">Select From Dropdown</option>
            <option value="cap1">Cap 1</option>
            <option value="cap2">Cap 2</option>
            <option value="cap3">Cap 3</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Update
        </button>
      </form>
    </div>
  );
}
