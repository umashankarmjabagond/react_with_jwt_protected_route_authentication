import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  try {
    const { exp } = jwtDecode(token);

    if (exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return <Navigate to="/signin" replace />;
    }
  } catch (error) {
    console.log("error", error);
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
