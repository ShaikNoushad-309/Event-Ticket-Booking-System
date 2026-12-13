import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthPage from "./pages/AuthPage";
import EventsPage from "./pages/EventsPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import { ROUTES } from "./constants/routes";
import { useEffect } from "react";
import useUserActions from "../store/useUserActions.js";
import ProtectChat from "./hooks/ProtectChat.jsx";
import AdminOnly from "./hooks/AdminOnly.jsx";

export default function App() {
  const { getAuthState } = useUserActions();

  useEffect(() => {
    getAuthState();
  }, []);

  return (
    <Routes>
      <Route path={ROUTES.AUTH} element={<AuthPage />} />

      <Route element={<ProtectChat />}>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.EVENTS} element={<EventsPage />} />
          <Route path={ROUTES.BOOKINGS} element={<MyBookingsPage />} />
          <Route element={<AdminOnly />}>
            <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to={ROUTES.EVENTS} replace />} />
      <Route path="*" element={<Navigate to={ROUTES.AUTH} replace />} />
    </Routes>
  );
}
