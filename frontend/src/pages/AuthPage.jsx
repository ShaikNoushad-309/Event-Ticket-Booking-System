import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthHero from "../components/auth/AuthHero";
import AuthTabs from "../components/auth/AuthTabs";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import Logo from "../components/common/Logo";
import api from "../services/api.js";
import useStore from "../../store/AppStore.js";
import useUserActions from "../../store/useUserActions.js";
import { ROUTES } from "../constants/routes";

const COPY = {
  login: { title: "Welcome back", subtitle: "Log in to book and manage your tickets." },
  register: { title: "Create your account", subtitle: "Sign up to start booking events." },
};

export default function AuthPage() {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();
  const isLoggedIn = useStore((state) => state.isLoggedIn);
  const setIsLoggedIn = useStore((state) => state.setIsLoggedIn);
  const { getUserData } = useUserActions();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(ROUTES.EVENTS, { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const handleLogin = async (formData) => {
    try {
      const { data } = await api.post("/api/auth/login", formData);
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      await getUserData();
      setIsLoggedIn(true);
      navigate(ROUTES.EVENTS, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to log in");
    }
  };

  const handleRegister = async (formData) => {
    try {
      const { data } = await api.post("/api/auth/register", formData);
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      await getUserData();
      setIsLoggedIn(true);
      navigate(ROUTES.EVENTS, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to register");
    }
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <AuthHero />

      <section className="flex justify-center px-5 py-7 sm:items-center sm:px-10 sm:py-14">
        <div className="w-full max-w-[420px]">
          <div className="mb-12 lg:hidden">
            <Logo />
          </div>

          <h1 className="text-[28px] font-bold leading-[34px] sm:text-[32px] sm:leading-10">{COPY[tab].title}</h1>
          <p className="mb-7 mt-1.5 text-[15px] leading-[22px] text-muted">{COPY[tab].subtitle}</p>

          <AuthTabs active={tab} onChange={setTab} />

          {tab === "login" ? (
            <LoginForm onSubmit={handleLogin} onSwitch={() => setTab("register")} />
          ) : (
            <RegisterForm onSubmit={handleRegister} onSwitch={() => setTab("login")} />
          )}
        </div>
      </section>
    </div>
  );
}
