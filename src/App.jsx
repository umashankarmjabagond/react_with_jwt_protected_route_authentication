import { BrowserRouter } from "react-router-dom";
import "./App.css";
import SignIn from "./features/auth/signin";
import AppRoutes from "./routes/index.jsx";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
