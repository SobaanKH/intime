import "./CTA.css";

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-glow"></div>

      <div className="cta-box">
        <p>Begin Your Journey</p>

        <h2>
          Some memories are meant <br />
          for the future.
        </h2>

        <span>
          Lock your thoughts, moments, and emotions today—
          and let time reveal them later.
        </span>

        <div className="cta-buttons">
          <button className="cta-primary">
            Create Capsule
          </button>

          <button className="cta-secondary">
            View Vault
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;