import "./Dashboard.css";
import {
  FaLock,
  FaUnlock,
  FaPlus,
  FaTrash
} from "react-icons/fa";

import { useEffect, useState } from "react";
import {
  getCapsules,
  deleteCapsule
} from "../../services/capsuleService";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [capsules, setCapsules] = useState([]);
  const [loading, setLoading] =
    useState(true);
  const [deletingId, setDeletingId] =
    useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCapsules = async () => {
      try {
        const data = await getCapsules();
        setCapsules(data);
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Failed to load capsules"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCapsules();
  }, []);

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);

      await deleteCapsule(id);

      setCapsules((prev) =>
        prev.filter(
          (capsule) => capsule._id !== id
        )
      );

      toast.success("Capsule deleted");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const totalCapsules = capsules.length;

  const lockedCapsules = capsules.filter(
    (capsule) =>
      new Date() < new Date(capsule.unlockDate)
  ).length;

  const unlockedCapsules = capsules.filter(
    (capsule) =>
      new Date() >= new Date(capsule.unlockDate)
  ).length;

  if (loading) {
    return (
      <section className="dashboard">
        <h2 className="loading-text">
          Loading your vault...
        </h2>
      </section>
    );
  }

  return (
    <section className="dashboard">
      {/* Top Section */}
      <div className="dashboard-top">
        <div>
          <p>Your Vault</p>
          <h1>Memory Capsules</h1>
        </div>

        <button
          className="create-btn"
          onClick={() => navigate("/create")}
        >
          <FaPlus />
          Create Capsule
        </button>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{totalCapsules}</h2>
          <p>Total Capsules</p>
        </div>

        <div className="stat-card">
          <h2>{lockedCapsules}</h2>
          <p>Locked</p>
        </div>

        <div className="stat-card">
          <h2>{unlockedCapsules}</h2>
          <p>Unlocked</p>
        </div>
      </div>

      {/* Capsules */}
      <div className="capsules-grid">
        {capsules.length > 0 ? (
          capsules.map((capsule) => {
            const isUnlocked =
              new Date() >=
              new Date(capsule.unlockDate);

            const daysLeft = Math.ceil(
              (new Date(capsule.unlockDate) -
                new Date()) /
                (1000 * 60 * 60 * 24)
            );

            return (
              <div
                className="capsule-card"
                key={capsule._id}
                onClick={() =>
                  navigate(
                    `/capsule/${capsule._id}`
                  )
                }
              >
                <div className="capsule-header">
                  <span
                    className={
                      isUnlocked
                        ? "status unlocked"
                        : "status locked"
                    }
                  >
                    {isUnlocked ? (
                      <>
                        <FaUnlock />
                        Unlocked
                      </>
                    ) : (
                      <>
                        <FaLock />
                        Locked
                      </>
                    )}
                  </span>
                </div>

                <h3>{capsule.title}</h3>

                <p className="unlock-date">
                  Unlocks on{" "}
                  {new Date(
                    capsule.unlockDate
                  ).toDateString()}
                </p>

                {!isUnlocked ? (
                  <div className="days-box">
                    <h2>{daysLeft}</h2>
                    <span>Days Left</span>
                  </div>
                ) : (
                  <button className="open-btn">
                    Open Capsule
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(capsule._id);
                  }}
                >
                  <FaTrash />
                  {deletingId === capsule._id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            );
          })
        ) : (
          <div className="empty-state">
            <h2>No capsules yet</h2>
            <p>
              Create your first memory capsule
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;