import "./CreateCapsule.css";
import { useState } from "react";
import { createCapsule } from "../../services/capsuleService";
import { uploadFile } from "../../services/uploadService";
import { useNavigate } from "react-router-dom";
import {
  FaLock,
  FaImage,
  FaVideo
} from "react-icons/fa";
import toast from "react-hot-toast";

const CreateCapsule = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] =
    useState(false);

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    unlockDate: "",
    visibility: "Private",
    media: []
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploading(true);

      const uploadedUrl = await uploadFile(file);

      setFormData((prev) => ({
        ...prev,
        media: [...prev.media, uploadedUrl]
      }));

      toast.success("Media uploaded");
    } catch (error) {
      console.log(error.response?.data);
      toast.error(
        error.response?.data?.message ||
        "Upload failed"
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return toast.error("Title required");
    }

    if (!formData.message.trim()) {
      return toast.error("Message required");
    }

    if (!formData.unlockDate) {
      return toast.error("Unlock date required");
    }

    if (
      new Date(formData.unlockDate) <=
      new Date()
    ) {
      return toast.error(
        "Unlock date must be in the future"
      );
    }

    try {
      setLoading(true);

      await createCapsule(formData);

      toast.success("Capsule sealed!");

      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-capsule">
      <div className="create-top">
        <p>Create Your Future Memory</p>
        <h1>Seal a Time Capsule</h1>
      </div>

      <form
        className="capsule-form"
        onSubmit={handleSubmit}
      >
        {/* Title */}
        <div className="form-group">
          <label>Capsule Title</label>
          <input
            type="text"
            name="title"
            placeholder="Letter to future me..."
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        {/* Message */}
        <div className="form-group">
          <label>Your Message</label>
          <textarea
            rows="8"
            name="message"
            placeholder="Write your memory..."
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Upload */}
        <div className="upload-grid">
          <label className="upload-box">
            <FaImage />
            <span>Upload Image</span>
            <input
              type="file"
              onChange={handleFileUpload}
              hidden
            />
          </label>

          <label className="upload-box">
            <FaVideo />
            <span>Upload Video</span>
            <input
              type="file"
              onChange={handleFileUpload}
              hidden
            />
          </label>
        </div>

        {uploading && (
          <p className="uploading-text">
            Uploading...
          </p>
        )}

        {/* Preview */}
        {formData.media.length > 0 && (
          <div className="preview-grid">
            {formData.media.map(
              (file, index) =>
                file.includes(".mp4") ||
                  file.includes(".webm") ? (
                  <video
                    key={index}
                    controls
                  >
                    <source src={file} />
                  </video>
                ) : (
                  <img
                    key={index}
                    src={file}
                    alt="preview"
                  />
                )
            )}
          </div>
        )}

        {/* Unlock Date */}
        <div className="form-group">
          <label>Unlock Date</label>
          <input
            type="date"
            name="unlockDate"
            value={formData.unlockDate}
            onChange={handleChange}
          />
        </div>

        {/* Visibility */}
        <div className="form-group">
          <label>Visibility</label>
          <select
            name="visibility"
            value={formData.visibility}
            onChange={handleChange}
          >
            <option>Private</option>
            <option>Shared</option>
            <option>Public</option>
          </select>
        </div>

        {/* Submit */}
        <button
          className="seal-btn"
          type="submit"
          disabled={loading}
        >
          <FaLock />
          {loading
            ? " Sealing..."
            : " Seal Capsule"}
        </button>
      </form>
    </section>
  );
};

export default CreateCapsule;