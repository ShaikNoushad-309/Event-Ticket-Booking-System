import { create } from 'zustand';

const useStore = create((set) => ({
    backendUrl : "http://localhost:3000",
    isLoggedIn: false,
    setIsLoggedIn: (bool) => {
        set(() => ({
            isLoggedIn: bool,
        }))
    },

    userData: {
        username: "N",
        email: "",
        password: "",
        role: "",
    },
    setUserData: (currUser) => {
        set((state) => ({
            userData: currUser ? currUser : state.userData,
        }))
    },

}));

export default useStore;