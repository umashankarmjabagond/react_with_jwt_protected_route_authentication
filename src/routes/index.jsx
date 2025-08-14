import SignIn from "../features/auth/signin";
import UserDetails from "../components/User/user";
import { Route, Routes } from "react-router-dom";
import SignUp from "../features/auth/signup";
import ProtectedRoute from "./ProtectedRoute";

import Interview from "../interview/Interview";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/interview" element={<Interview />} />
      <Route
        path="/user"
        element={
          <ProtectedRoute>
            <UserDetails />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
