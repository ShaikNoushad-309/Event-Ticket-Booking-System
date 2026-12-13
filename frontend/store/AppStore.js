import { create } from 'zustand';

const useStore = create((set) => ({
  backendUrl: import.meta.env.VITE_API_URL || "http://localhost:3000",
  isLoggedIn: false,
  authChecked: false,
  setIsLoggedIn: (isLoggedIn) => set({ isLoggedIn }),
  setAuthChecked: (authChecked) => set({ authChecked }),
  userData: {
    name: "",
    email: "",
    role: "",
  },
  setUserData: (userData) => set({ userData }),
  clearUser: () => set({
    isLoggedIn: false,
    authChecked: true,
    userData: { name: "", email: "", role: "" },
  }),
}));

export default useStore;