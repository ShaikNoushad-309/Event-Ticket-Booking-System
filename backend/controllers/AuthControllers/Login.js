
import User from "../../models/User.js";

const login = async (req, res) => {

    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({success: false, message: "Please provide all the required fields"});
    }

    try{
        // const existingUser = await UserModel.findOne({"email":email});

        const existingUser = await UserModel.findOne({"email":email,"password":password}); // left here!!!!!!

        // const existingUser = await UserModel.findOne(
        //     {"userCredentials.email":email},
        //     {"userCredentials":1, "_id":1});

        if(!existingUser){
            return res.status(400).json({success: false, message: "User does not exist"});
        }
        console.log("Existing user in DB: ", existingUser);
        const userPswd = existingUser.password;
        if(userPswd !== password){
            return res.status(400).json({success: false, message: "Invalid password"});
        }
       return res.status(200).json({success: true, userPswd});
    }catch (err){
        return res.status(400).json({success: false, message: `Error while logging in: ${err.message}`});
    }
};

export default login;
