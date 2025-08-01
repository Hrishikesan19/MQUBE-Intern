import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import RegistrationForm from "./components/RegistrationForm";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<RegistrationForm /> } />
      <Route path="/login" element={<Login />} /> {/* Login route */}
      <Route path="/admin/:randomString" element={<AdminDashboard />} /> {/* Dynamic admin route */}
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
