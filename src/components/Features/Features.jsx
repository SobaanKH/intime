import "./Features.css";
import {
  FaLock,
  FaCalendarAlt,
  FaCloudUploadAlt,
  FaUnlockAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLock />,
    title: "Seal Your Memories",
    desc: "Store messages, photos, videos, and thoughts inside secure encrypted capsules.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Choose Unlock Time",
    desc: "Set a future date and lock your capsule until that exact moment arrives.",
  },
  {
    icon: <FaCloudUploadAlt />,
    title: "Cloud Protected",
    desc: "Your capsules remain safe in the vault with persistent storage and privacy.",
  },
  {
    icon: <FaUnlockAlt />,
    title: "Relive the Moment",
    desc: "Open your capsule when the countdown ends and revisit your past self.",
  },
];

const Features = () => {
  return (
    <section className="features">
      <div className="features-top">
        <p>How It Works</p>
        <h2>Built For The Future</h2>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;