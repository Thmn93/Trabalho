import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./components/Toast";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import DigitalRain from "./components/DigitalRain";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Encrypt from "./pages/Encrypt";
import Decrypt from "./pages/Decrypt";

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <DigitalRain />
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/encrypt"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <Encrypt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/decrypt"
              element={
                <ProtectedRoute>
                  <Navbar />
                  <Decrypt />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}