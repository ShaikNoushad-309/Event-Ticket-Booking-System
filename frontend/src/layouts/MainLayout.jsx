import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import useStore from "../../store/AppStore.js";

export default function MainLayout() {
  const navigate = useNavigate();
  const currentUser = useStore((state) => state.userData);
  const clearUser = useStore((state) => state.clearUser);

  const handleLogout = async () => {
    try {
      await api.post("/api/auth/logout");
      clearUser();
      toast.success("Logged out successfully");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to log out");
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={currentUser} onLogout={handleLogout} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
