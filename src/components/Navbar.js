import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>Student Portal</h2>
      <div className="nav-buttons">
        {!userRole ? (
          <>
            <button className="nav-btn" onClick={() => navigate("/login")}>Login</button>
            <button className="nav-btn signup-btn" onClick={() => navigate("/signup")}>Signup</button>
          </>
        ) : (
          <>
            {userRole === "admin" && (
              <button className="nav-btn" onClick={() => navigate("/admin")}>Dashboard</button>
            )}
            {userRole === "student" && (
              <button className="nav-btn" onClick={() => navigate("/application")}>Application</button>
            )}
            <button className="nav-btn signup-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
