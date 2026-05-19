import axios from "axios";

const AUTH_API =
  "https://ai-complaint-backend-kz28.onrender.com/api/auth";


// Signup
export const signupUser = async (
  userData
) => {
  const response = await axios.post(
    `${AUTH_API}/signup`,
    userData
  );

  return response.data;
};


// Login
export const loginUser = async (
  userData
) => {
  const response = await axios.post(
    `${AUTH_API}/login`,
    userData
  );

  return response.data;
};