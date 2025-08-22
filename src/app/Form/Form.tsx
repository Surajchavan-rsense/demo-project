"use client";

import { useState, FormEvent, useEffect } from "react";

export default function FormPage() {
 const [formData, setFormData] = useState({
  program: "",
  firstName: "",
  middleName: "",
  lastName: "",
  gender: "",
  mobileNumber: "",
  registrationYear: "",
  admitTo: "",
  admissionDate: "",
  admissionType: "",
  email: "",
});


   // Load from localStorage on page load
  // useEffect(() => {
  //   const savedData = localStorage.getItem("admissionForm");
  //   if (savedData) {
  //     setFormData(JSON.parse(savedData));
  //   }
  // }, []);
  
 // Change handler 
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

 

  // Submit handler  old for local 
  // const handleSubmit = async (e: FormEvent) => {
  //   e.preventDefault();
  //   const result = await submitFormData(formData);
  //   alert(result.message);
  //   setFormData({
  //   program: "",
  //   firstName:"",
  //   middleName:"",
  //   lastName:"",
  //   gender:"",
  //   mobileNumber:"",
  //   registrationYear:"",
  //   admitTo:"",
  //   admissionDate:"",
  //   admissionType:"",
  //   email: "",
  //   });
  // };

  //  //  Fake Api function 
  // const submitFormData = async (data: typeof formData) => {
  //   console.log("Form data received:", data);
  //   return { message: "Form submitted successfully!" };
  // };



  const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  try {
    const result = await submitFormData(formData);
    const message= "Form submitted successfully!"
    if (result.error) {
      alert("Error: " + result.error);
    } else {
      alert(message);
    }
    setFormData({
      program: "",
      firstName:"",
      middleName:"",
      lastName:"",
      gender:"",
      mobileNumber:"",
      registrationYear:"",
      admitTo:"",
      admissionDate:"",
      admissionType:"",
      email: "",
    });
    // localStorage.removeItem("admissionForm");
  } catch (err) {
    alert("Something went wrong while submitting form");
  }
};


//call api 
// const submitFormData = async (data: typeof formData) => {
//   const res = await fetch("http://localhost:4000/students", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });

//   return await res.json();
// };

const submitFormData = async (data: typeof formData) => {
  const payload = {
    ...data,
    admissionDate: data.admissionDate ? new Date(data.admissionDate).toISOString() : null,
  };

  const res = await fetch("http://localhost:4000/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to submit form");
  }

  return await res.json();
};



  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Admission Form</h1>

        <div>
          <label className="block mb-1 text-sm font-medium">Program<span style={{color:'red'}}>*</span></label>
           <select
            name="program"
            value={formData.program}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

        <div>
          <label className="block mb-1 text-sm font-medium">First Name<span style={{color:'red'}}>*</span></label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Middle Name<span style={{color:'red'}}>*</span></label>
          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Last Name<span style={{color:'red'}}>*</span></label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">gender</label>
          <select 
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required>
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
        </div>

        
        <div>
          <label className="block mb-1 text-sm font-medium">email Id<span style={{color:'red'}}>*</span></label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Mobile Number</label>
          <input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            pattern="[0-9]{10}"
            placeholder="1234567890"
            
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Registration Year</label>
          <select 
            name="registrationYear"
            value={formData.registrationYear}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required>
              <option value="">Select Registration Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
              <option value="2018">2018</option>
              <option value="2017">2017</option>
              <option value="2016">2016</option>
            </select>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Admit To</label>
          <select 
            name="admitTo"
            value={formData.admitTo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required>
              <option value="">Select From Dropdown</option>
              <option value="firstyear">First Year</option>
              <option value="secoundyear">Secound Year</option>
            </select>
        </div>

      
        <div>
          <label className="block mb-1 text-sm font-medium">Date of Admission</label>
          <input
            type="date"
            name="admissionDate"
            value={formData.admissionDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            
          />
        </div>

       
        <div>
          <label className="block mb-1 text-sm font-medium">Type Of Admission</label>
          <select 
            name="admissionType"
            value={formData.admissionType}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required>
              <option value="">Select From Dropdown</option>
              <option value="cap1">Cap 1</option>
              <option value="cap2">Cap 2</option>
              <option value="cap3">Cap 3</option>
            </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
