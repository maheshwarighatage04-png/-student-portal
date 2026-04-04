import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "Arial" }}>
      
      {/* 🔥 NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px",
          background: "#333",
          color: "white",
        }}
      >
        <h2>Student Portal</h2>

        <div>
          <button
            style={{ marginRight: "10px" }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button onClick={() => navigate("/signup")}>
            Signup
          </button>
        </div>
      </nav>

      {/* 🔥 MAIN SECTION */}
      <div
        style={{
          padding: "50px",
          textAlign: "center",
        }}
      >
        <h1>Welcome to Student Application Portal</h1>
        <p>Apply easily and track your application status</p>

        <button
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            fontSize: "16px",
          }}
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </div>

      {/* 🔥 FOOTER */}
      <footer
        style={{
          marginTop: "100px",
          padding: "15px",
          background: "#333",
          color: "white",
          textAlign: "center",
        }}
      >
        <p>© 2026 Student Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default HomePage;
