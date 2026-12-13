import { toast } from "react-toastify";
import api from "../src/services/api.js";
import useStore from "./AppStore.js";

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

const useUserActions = () => {
  const setUserData = useStore((state) => state.setUserData);
  const setIsLoggedIn = useStore((state) => state.setIsLoggedIn);
  const setAuthChecked = useStore((state) => state.setAuthChecked);
  const clearUser = useStore((state) => state.clearUser);

  const getUserData = async () => {
    const { data } = await api.get("/api/users/getuser");
    if (!data.success) {
      throw new Error(data.message || "Unable to fetch user data");
    }
    setUserData(data.currentUser);
    return data.currentUser;
  };

  const getAuthState = async () => {
    try {
      const { data } = await api.get("/api/auth/is_auth");
      if (!data.success) {
        clearUser();
        return false;
      }
      setIsLoggedIn(true);
      await getUserData();
      return true;
    } catch (error) {
      clearUser();
      if (error.response?.status !== 401) {
        toast.error(getErrorMessage(error, "Unable to verify your session"));
      }
      return false;
    } finally {
      setAuthChecked(true);
    }
  };

  return { getUserData, getAuthState };
};

export default useUserActions;
