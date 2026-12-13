import { Navigate, Outlet } from "react-router-dom";
import useStore from "../../store/AppStore.js";

export default function ProtectChat() {
  const authChecked = useStore((state) => state.authChecked);
  const isLoggedIn = useStore((state) => state.isLoggedIn);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted" role="status">
        Checking your session...
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
