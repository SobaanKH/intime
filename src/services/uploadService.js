import axios from "axios";

const API =
  "https://intime-backend.vercel.app/api/upload";

const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return user?.token;
};

export const uploadFile = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const res = await axios.post(
    API,
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.data.url;
};