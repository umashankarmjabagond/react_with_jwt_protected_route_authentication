import { useState } from "react";
import userApi from "../../../config/userApi";
import { useNavigate } from "react-router-dom";
import GoogleLogin from "../googleAuth/GoogleLogin";

export default function SignIn() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = formData;

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    const response = await userApi.signInAPi(formData);
    console.log("response after login", response);
    if (response.status === 200) {
      console.log("inside status check");
      localStorage.setItem("token", response?.data?.token);
    }
    setFormData({ email: "", password: "" });
    navigate("/user");
  };

  const handleGoogleLoginSuccess = () => {
    alert("google token received successfully");
    navigate("/user");
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="bg-gradient-to-br from-blue-400 to-purple-600 backdrop-blur-md p-8 rounded-2xl shadow-lg max-w-sm w-full text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div style={{ gap: "20px" }}>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2 rounded-lg bg-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="w-full px-4 py-2 rounded-lg bg-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <span
                className="absolute right-3 top-2.5 cursor-pointer text-sm"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          {error && <p className="text-red-200 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-100 transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-sm mt-4 text-center">
          Don't have an account?{" "}
          <a href="/signup" style={{ color: "blue" }} className="underline">
            Register
          </a>
        </p>
        <br />
        <GoogleLogin onLoginSuccess={handleGoogleLoginSuccess} />
      </div>
    </div>
  );
}
