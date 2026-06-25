import axios from "axios";

const API =
  "https://intime-backend.vercel.app/api/capsules";

/*
  Get token from localStorage
*/
const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return user?.token;
};

/*
  Create Capsule
*/
export const createCapsule = async (
  capsuleData
) => {
  const res = await axios.post(
    API,
    capsuleData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.data;
};

/*
  Get All Capsules
*/
export const getCapsules = async () => {
  const res = await axios.get(API, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  return res.data;
};

/*
  Get Single Capsule
*/
export const getCapsuleById = async (
  id
) => {
  const res = await axios.get(
    `${API}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.data;
};

/*
  Edit Capsule
*/
export const editCapsule = async (
  id,
  updatedData
) => {
  const res = await axios.put(
    `${API}/${id}`,
    updatedData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.data;
};

/*
  Delete Capsule
*/
export const deleteCapsule = async (
  id
) => {
  const res = await axios.delete(
    `${API}/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  return res.data;
};