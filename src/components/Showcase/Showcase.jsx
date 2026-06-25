import "./Showcase.css";
import { FaLock, FaClock, FaImage, FaVideo } from "react-icons/fa";

const Showcase = () => {
  return (
    <section className="showcase">
      <div className="showcase-left">
        <p>Inside The Vault</p>
        <h2>Your Future Memories, Protected</h2>

        <p className="showcase-desc">
          Every capsule stays encrypted and locked until its unlock date.
          Store your emotions, milestones, and hidden memories for your future self.
        </p>

        <div className="showcase-list">
          <div>
            <FaLock />
            <span>Encrypted & Secure</span>
          </div>

          <div>
            <FaClock />
            <span>Countdown Tracking</span>
          </div>

          <div>
            <FaImage />
            <span>Media Support</span>
          </div>

          <div>
            <FaVideo />
            <span>Video Memories</span>
          </div>
        </div>
      </div>

      <div className="showcase-right">
        <div className="capsule-card">
          <div className="capsule-top">
            <span className="capsule-status">LOCKED</span>
            <FaLock />
          </div>

          <h3>Letter To Future Me</h3>

          <p>
            A capsule filled with my goals, fears, and dreams for the next 5 years.
          </p>

          <div className="capsule-meta">
            <div>
              <span>Created</span>
              <h4>June 2026</h4>
            </div>

            <div>
              <span>Unlocks</span>
              <h4>Jan 2030</h4>
            </div>
          </div>

          <div className="countdown-box">
            <h2>1280 Days</h2>
            <span>Remaining</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;