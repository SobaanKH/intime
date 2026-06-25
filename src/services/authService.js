import axios from "axios";

const API = "https://intime-backend.vercel.app/api/auth";

/* Register */
export const registerUser = async (userData) => {
  const res = await axios.post(
    `${API}/register`,
    userData
  );

  return res.data;
};

/* Login */
export const loginUser = async (userData) => {
  const res = await axios.post(
    `${API}/login`,
    userData
  );

  return res.data;
};