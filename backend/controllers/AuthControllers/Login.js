import jwt from 'jsonwebtoken';
import User from "../../models/User.js";

const login = async (req, res) => {

    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({success: false, message: "Please provide all the required fields"});
    }

    try{
        // const existingUser = await User.findOne({"email":email});

        const existingUser = await User.findOne({"email":email,"password":password}); // left here!!!!!!

        // const existingUser = await User.findOne(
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
        const token = jwt.sign({id: existingUser._id}, process.env.SECRET_KEY, {expiresIn: "7h"});
        res.cookie("token", token, {httpOnly: true,
            maxAge:7 * 24 * 60 * 60 * 1000});
        return res.json({success: true, message: "User logged in successfully"});
    }catch (err){
        return res.status(400).json({success: false, message: `Error while logging in: ${err.message}`});
    }
};

export default login;
