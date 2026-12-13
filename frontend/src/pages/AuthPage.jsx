import { useState,useEffect } from "react";
import { useNavigate } from "react-dom";
import AuthHero from "../components/auth/AuthHero";
import AuthTabs from "../components/auth/AuthTabs";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import Logo from "../components/common/Logo";
import useStore from "../../store/AppStore.js";
import  useUserActions from "../../store/useUserActions.js";
import axios from "axios";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

const COPY = {
  login: { title: "Welcome back", subtitle: "Log in to book and manage your tickets." },
  register: { title: "Create your account", subtitle: "Sign up to start booking events." },
};

// Page 1 · Auth — Log in / Register
export default function AuthPage() {
  const [tab, setTab] = useState("login");

   const backendUrl = useStore(state => state.backendUrl);
  const setIsLoggedIn = useStore(state => state.setIsLoggedIn);
  const isLoggedIn = useStore(state => state.isLoggedIn);
  const { getUserData } = useUserActions();
  const navigate = useNavigate();

    const {
      register,
      formState: { errors ,reset}
    } = useForm();

  const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        // confirmPassword: ''
    });

  
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
    }
  });

  const handleLogin = async (fData) => {
    // TODO: call login API
    console.log('Form submitted:', fData);
        const newFormData = {...formData,...fData};
        setFormData(newFormData);
        console.log('New Form data submitted:', newFormData);
            console.log('Login');
            try{
                const {data} = await axios.post(`${backendUrl}/api/auth/login`,newFormData);
                console.log("Data in Login.jsx:",data);
                if(data.success ){
                    await getUserData();
                    setIsLoggedIn(true);
                    navigate('/');
                }else{
                    toast.error(data.message);
                }
            }catch (err) {
                console.error("Error in login:",err.message);
                toast.error("Check your credentials and try again");
            }
  };

  const handleRegister = async (fData) => {
    // TODO: call register API

    console.log('Form submitted:', fData);
        const newFormData = {...formData,...fData};
        setFormData(newFormData);
        console.log('New Form data submitted:', newFormData);
     try {
                console.log('Signup');
                const {data} = await axios.post(`${backendUrl}/api/auth/register`,newFormData);
                console.log(data);
                if(data.success){
                    await getUserData();
                    setIsLoggedIn(true);
                    navigate('/');
                }
            }catch (err) {
                console.log("Error in signup:",err.message);
                toast.error("An error occurred during registration");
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
            <LoginForm key="login" onSubmit={handleLogin} onSwitch={() => setTab("register")} />
          ) : (
            <RegisterForm key="register" onSubmit={handleRegister} onSwitch={() => setTab("login")} />
          )}
        </div>
      </section>
    </div>
  );
}
