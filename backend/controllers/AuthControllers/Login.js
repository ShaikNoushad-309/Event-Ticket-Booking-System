
import User from "../../models/User.js";

const login = async (req, res) => {

    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({success: false, message: "Please provide all the required fields"});
    }

   return res.status(200);
};

export default login;
