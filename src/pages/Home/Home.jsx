import "./Home.css";
import { Link } from "react-router-dom";
import {
  FaClock,
  FaLock,
  FaRocket
} from "react-icons/fa";

const Home = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <section className="home">
      <div className="hero-container">
        {/* LEFT */}
        <div className="hero-left">
          <p className="hero-badge">
            Future Memories • Locked in Time
          </p>

          <h1>
            Seal Your Memories.
            <span> Open Them Later.</span>
          </h1>

          <p className="hero-text">
            InTime lets you create digital
            capsules filled with thoughts,
            photos, and videos—locked until
            the future.
          </p>

          <div className="hero-buttons">
            {user ? (
              <>
                <Link
                  to="/create"
                  className="primary-btn"
                >
                  Create Capsule
                </Link>

                <Link
                  to="/dashboard"
                  className="secondary-btn"
                >
                  View Vault
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="primary-btn"
                >
                  Get Started
                </Link>

                <Link
                  to="/login"
                  className="secondary-btn"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <div className="capsule-card">
            <FaClock className="card-icon" />
            <h3>Time Locked</h3>
            <p>
              Unlock memories in days, months,
              or years.
            </p>
          </div>

          <div className="capsule-card">
            <FaLock className="card-icon" />
            <h3>Secure Vault</h3>
            <p>
              Your capsules stay private and
              encrypted.
            </p>
          </div>

          <div className="capsule-card">
            <FaRocket className="card-icon" />
            <h3>Future Delivery</h3>
            <p>
              Revisit your past self when the
              time arrives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;