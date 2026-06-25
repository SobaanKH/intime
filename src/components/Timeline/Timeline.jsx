import "./Timeline.css";

const timelineData = [
  {
    step: "01",
    title: "Create Your Capsule",
    desc: "Write messages, upload photos, videos, or memories you want to preserve.",
  },
  {
    step: "02",
    title: "Seal It Securely",
    desc: "Choose a future unlock date and lock the capsule inside the digital vault.",
  },
  {
    step: "03",
    title: "Time Passes",
    desc: "Your memories remain protected while the countdown moves toward your chosen date.",
  },
  {
    step: "04",
    title: "Unlock & Relive",
    desc: "Revisit your past, emotions, and moments exactly when the time arrives.",
  },
];

const Timeline = () => {
  return (
    <section className="timeline-section">
      <div className="timeline-header">
        <p>The Journey</p>
        <h2>How TimeVault Works</h2>
      </div>

      <div className="timeline-wrapper">
        <div className="timeline-line"></div>

        {timelineData.map((item, index) => (
          <div
            key={index}
            className={`timeline-item ${
              index % 2 === 0 ? "left" : "right"
            }`}
          >
            <div className="timeline-dot">{item.step}</div>

            <div className="timeline-card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;