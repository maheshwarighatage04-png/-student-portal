import { useState } from "react";
import API from "../api";

function ApplicationPage() {
  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    course: "",
    dob: "",
    phone: "",
    reason: "",
    status: "PENDING"
  });

  const handleSubmit = async () => {
    await API.post("/applications", form);
    alert("Application Submitted");
  };

  return (
    <div>
      <h2>Application Form</h2>

      <input placeholder="Full Name" onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
      <input placeholder="Student ID" onChange={(e) => setForm({ ...form, studentId: e.target.value })} />

      <select onChange={(e) => setForm({ ...form, course: e.target.value })}>
        <option>Engineering</option>
        <option>MBA</option>
        <option>Science</option>
      </select>

      <input type="date" onChange={(e) => setForm({ ...form, dob: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />

      <textarea placeholder="Reason" onChange={(e) => setForm({ ...form, reason: e.target.value })} />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ApplicationPage;
