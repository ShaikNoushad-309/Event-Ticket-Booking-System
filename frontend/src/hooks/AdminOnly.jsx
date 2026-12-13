import { Navigate, Outlet } from "react-router-dom";
import useStore from "../../store/AppStore.js";
import { ROUTES } from "../constants/routes";

export default function AdminOnly() {
  const role = useStore((state) => state.userData.role);
  return role === "admin" ? <Outlet /> : <Navigate to={ROUTES.EVENTS} replace />;
}
