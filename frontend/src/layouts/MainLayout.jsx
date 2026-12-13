import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { mockAdmin, mockUser } from "../data/mockData";
import { ROUTES } from "../constants/routes";
import { useLocation } from "react-router";
import axios from "axios";
import useStore from "../../store/AppStore.js";
import { toast } from "react-toastify";

export default function MainLayout() {
  const { pathname } = useLocation();
  const backendUrl = useStore(state => state.backendUrl);

  // TODO: replace with the logged-in user from your auth context / store.
  // (Here admin is shown on /admin only so you can preview both navbars.)
  // const currentUser = pathname.startsWith(ROUTES.ADMIN) ? mockAdmin : mockUser;

  const currentUser = mockAdmin;

  const handleLogout = async () => {
    // TODO: clear session + navigate to /login

      // setIsMenuOpen(false);
      
        const { data } = await axios.post(`${backendUrl}/api/auth/logout`);

        if (data.success) {
            setIsLoggedIn(false);
            toast.success("Logged out successfully");
        } else {
            toast.error(data.message);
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
