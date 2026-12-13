import React, {useEffect, useState} from 'react';
import useStore from "../../store/AppStore.js";
import {useNavigate} from "react-router-dom";
import useUserActions from "../../store/useUserActions.js";

const ProtectChat = ({children}) => {

    const [isChecking, setIsChecking] = useState(false);
    const {getAuthState} = useUserActions();

   const isLoggedIn = useStore((state) => state.isLoggedIn);
   const userData = useStore((state)=> state.userData);

    const navigate = useNavigate();

    useEffect(() => {
        console.log("UserData in EMS Protection comp: ", userData);
        console.log("isLoggedIn in EMS Protection comp: ", isLoggedIn);

       const verifyAuth = async ()=>{
           // setIsChecking(true);
           try{
               await getAuthState();
           }catch(err){
               console.error("Auth check failed in protection component: ", err);
           }
       }

       // Only verify auth if we're not already logged in.
        if(!isLoggedIn) {
            console.log("isLoggedIn is false in protection component, so verifying auth...");
            verifyAuth().then(()=>{
                console.log("Auth check successful in protection component");
            });
        }

        if(!isLoggedIn && !userData.username){
            navigate('/login');
        }

    }, [isLoggedIn,navigate,userData.username,isChecking]);

    return isLoggedIn ?  children :null;
};

export default ProtectChat;