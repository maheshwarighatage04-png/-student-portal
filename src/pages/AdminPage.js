import { useEffect, useState } from "react";
import API from "../api";

function AdminPage() {
  const [apps, setApps] = useState([]);

  const loadData = async () => {
    const res = await API.get("/applications");
    setApps(res.data);
  };

  const deleteApp = async (id) => {
    await API.delete(`/applications/${id}`);
    loadData();
  };

  const updateStatus = async (id, status) => {
    await API.patch(`/applications/${id}?status=${status}`);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {apps.map((a) => (
        <div key={a.id}>
          <h3>{a.fullName}</h3>
          <p>{a.course}</p>
          <p>Status: {a.status}</p>

          <button onClick={() => updateStatus(a.id, "APPROVED")}>Approve</button>
          <button onClick={() => updateStatus(a.id, "REJECTED")}>Reject</button>
          <button onClick={() => deleteApp(a.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default AdminPage;
