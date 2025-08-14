const baseUrl = import.meta.env.VITE_API_BASE_URL;
import axios from "axios";

const signInAPi = async (formData) => {
  const url = `${baseUrl}/auth/signin`;
  try {
    return await axios.post(`${url}`, formData);
  } catch (err) {
    console.log("error in sign in", err);
  }
};

const signUp = async (formData) => {
  const url = `${baseUrl}/auth/signup`;
  try {
    const response = await axios.post(`${url}`, formData);

    console.log("response for signup", response);
  } catch (err) {
    console.log("error in signup", err);
  }
};

export default { signInAPi, signUp };
