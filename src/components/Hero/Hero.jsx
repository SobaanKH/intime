import "./Hero.css";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-left">
        <p className="hero-badge">Store memories beyond time</p>

        <h1>
          Lock Your <span>Moments</span> <br />
          Into The Future
        </h1>

        <p className="hero-desc">
          Create digital time capsules filled with memories, emotions,
          photos, and messages—sealed until the exact moment you choose.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Create Capsule</button>
          <button className="secondary-btn">Explore Vault</button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>12K+</h3>
            <span>Capsules Created</span>
          </div>

          <div>
            <h3>8K+</h3>
            <span>Future Memories</span>
          </div>

          <div>
            <h3>99%</h3>
            <span>Secure Storage</span>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <motion.div
          className="orb-container"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "linear"
          }}
        >
          <div className="orb-ring ring1"></div>
          <div className="orb-ring ring2"></div>
          <div className="core-orb"></div>
        </motion.div>

        <div className="floating-card">
          <p>Unlock Date</p>
          <h4>01 Jan 2030</h4>
        </div>
      </div>

    </section>
  );
};

export default Hero;