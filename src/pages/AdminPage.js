import { useEffect, useState } from "react";
import API from "../api";

function AdminPage() {
  const [apps, setApps] = useState([]);

  const loadData = async () => {
    const res = await API.get("/applications");
    setApps(res.data || []);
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
    <div className="page-container" style={{ alignItems: 'flex-start', paddingTop: '80px' }}>
      <div style={{ width: '100%', maxWidth: '1200px' }}>
        <h2 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Admin Dashboard</h2>
        
        {apps.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#b0b0b0', fontSize: '1.2rem', padding: '40px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '20px' }}>
            No applications found. Please submit an application from the Application Page.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
            {apps.map((a) => (
              <div key={a.id} className="auth-form" style={{ padding: '24px', margin: 0, border: '1px solid rgba(255, 255, 255, 0.15)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '8px' }}>{a.fullName}</h3>
                <p style={{ margin: '8px 0', color: '#b0b0b0' }}>Course: <strong style={{ color: '#fff' }}>{a.course}</strong></p>
                <p style={{ margin: '8px 0', color: '#b0b0b0' }}>Phone: <strong style={{ color: '#fff' }}>{a.phone}</strong></p>
                
                <p style={{ 
                  margin: '15px 0', 
                  padding: '8px 12px',
                  borderRadius: '8px',
                  display: 'inline-block',
                  background: a.status === 'APPROVED' ? 'rgba(46, 204, 113, 0.2)' : (a.status === 'REJECTED' ? 'rgba(231, 76, 60, 0.2)' : 'rgba(243, 156, 18, 0.2)'),
                  color: a.status === 'APPROVED' ? '#2ecc71' : (a.status === 'REJECTED' ? '#e74c3c' : '#f39c12'),
                  fontWeight: '600'
                }}>
                  Status: {a.status}
                </p>

                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '20px' }}>
                  <button className="nav-btn signup-btn" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', color: '#111' }} onClick={() => updateStatus(a.id, "APPROVED")}>Approve</button>
                  <button className="nav-btn" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', background: 'linear-gradient(45deg, #ff9a9e, #ff8a8e)', color: '#111' }} onClick={() => updateStatus(a.id, "REJECTED")}>Reject</button>
                  <button className="nav-btn" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }} onClick={() => deleteApp(a.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
