import "./CapsuleDetails.css";
import { useEffect, useState } from "react";
import {
  getCapsuleById,
  editCapsule
} from "../../services/capsuleService";
import { useParams } from "react-router-dom";
import {
  FaLock,
  FaUnlock,
  FaEdit,
  FaSave
} from "react-icons/fa";
import toast from "react-hot-toast";

const CapsuleDetails = () => {
  const { id } = useParams();

  const [capsule, setCapsule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] =
    useState(false);

  const [formData, setFormData] = useState({
    title: "",
    message: ""
  });

  useEffect(() => {
    const fetchCapsule = async () => {
      try {
        const data = await getCapsuleById(id);

        setCapsule(data);

        setFormData({
          title: data.title,
          message: data.message
        });
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Failed to load capsule"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCapsule();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const updated =
        await editCapsule(id, formData);

      setCapsule(updated);
      setIsEditing(false);

      toast.success(
        "Capsule updated successfully"
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update capsule"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="capsule-details">
        <h2>Loading...</h2>
      </section>
    );
  }

  if (!capsule) {
    return (
      <section className="capsule-details">
        <h2>Capsule not found</h2>
      </section>
    );
  }

  const isUnlocked =
    new Date() >=
    new Date(capsule.unlockDate);

  const canEdit =
    (new Date() -
      new Date(capsule.createdAt)) /
      1000 <=
    60;

  return (
    <section className="capsule-details">
      <div className="capsule-top">
        <div>
          <p>Capsule Details</p>

          {isEditing ? (
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          ) : (
            <h1>{capsule.title}</h1>
          )}
        </div>

        <div className="status-box">
          {isUnlocked ? (
            <>
              <FaUnlock />
              <span>Unlocked</span>
            </>
          ) : (
            <>
              <FaLock />
              <span>Locked</span>
            </>
          )}
        </div>
      </div>

      <div className="capsule-body">
        <p className="unlock-date">
          Unlock Date:{" "}
          {new Date(
            capsule.unlockDate
          ).toDateString()}
        </p>

        {isEditing ? (
          <textarea
            rows="8"
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
        ) : (
          <p className="capsule-message">
            {capsule.message}
          </p>
        )}

        {capsule.media?.length > 0 && (
          <div className="media-grid">
            {capsule.media.map(
              (file, index) =>
                file.includes(".mp4") ||
                file.includes(".webm") ? (
                  <video
                    key={index}
                    controls
                    width="250"
                  >
                    <source src={file} />
                  </video>
                ) : (
                  <img
                    key={index}
                    src={file}
                    alt="capsule-media"
                    width="250"
                  />
                )
            )}
          </div>
        )}

        {canEdit && (
          <div className="edit-actions">
            {!isEditing ? (
              <button
                onClick={() =>
                  setIsEditing(true)
                }
              >
                <FaEdit />
                Edit Capsule
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={saving}
              >
                <FaSave />
                {saving
                  ? " Saving..."
                  : " Save Changes"}
              </button>
            )}
          </div>
        )}

        {!canEdit && (
          <p className="edit-expired">
            Editing window expired
          </p>
        )}
      </div>
    </section>
  );
};

export default CapsuleDetails;