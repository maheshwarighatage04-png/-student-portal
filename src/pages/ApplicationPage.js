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
    <div className="page-container">
      <div className="auth-form" style={{ maxWidth: '600px' }}>
        <h2 className="page-title">Application Form</h2>
        <div className="form-group">
          <input className="form-field" placeholder="Full Name" onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          <input className="form-field" placeholder="Student ID" onChange={(e) => setForm({ ...form, studentId: e.target.value })} />

          <select className="form-field" onChange={(e) => setForm({ ...form, course: e.target.value })}>
            <option>Engineering</option>
            <option>MBA</option>
            <option>Science</option>
          </select>

          <input className="form-field" type="date" onChange={(e) => setForm({ ...form, dob: e.target.value })} />
          <input className="form-field" placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />

          <textarea className="form-field" placeholder="Reason" onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </div>
        <button className="submit-btn" onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default ApplicationPage;
