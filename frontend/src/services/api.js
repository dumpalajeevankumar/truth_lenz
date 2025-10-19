export async function fetchTestMessage() {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/test/');
    const data = await response.json();
    return data.message;
  } catch (error) {
    console.error("Error connecting to backend:", error);
    return "Failed to connect!";
  }
}

import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api/";

export const signupUser = async (username, password) => {
  const res = await axios.post(BASE_URL + "signup/", { username, password });
  return res.data;
};

export const loginUser = async (username, password) => {
  const res = await axios.post(BASE_URL + "login/", { username, password });
  return res.data;
};

