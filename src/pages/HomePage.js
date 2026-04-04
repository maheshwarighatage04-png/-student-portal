import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* 🔥 HERO SECTION */}
      <main className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Student Application Portal</h1>
          <p className="hero-desc">Apply easily and track your application status in real-time</p>

          <button
            className="cta-btn"
            onClick={() => navigate("/login")}
          >
            🚀 Get Started
          </button>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
