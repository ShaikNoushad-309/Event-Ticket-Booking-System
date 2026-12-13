import jwt from "jsonwebtoken";
import User from "../../models/User.js";

const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if(!name || !email || !password || !role) {
            return res.status(400).json({ success:false,message:"Please enter all fields"});
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                 success:false,message: "Invalid email format"
            });
        }
        if(password.length < 8)
            return res.status(400).json({ success:false,message:"Password must be at least 8 characters"});

        // Counters: "should return false if email is already registered"
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({  success:false, message: "Email already registered" });
        }

        const newUser = new User({
            name,
            email,
            password,
            role
        }); 
        await newUser.save();
        const token = jwt.sign({id: newUser._id}, process.env.SECRET_KEY, {expiresIn: "7h"});
        res.cookie("token", token, {httpOnly: true,
            maxAge:7 * 24 * 60 * 60 * 1000});

        return res.status(200).json({success:true,message:"Successfully Registered"});

    } catch (error) {
        return res.status(400).json({
             success:false,message: error.message
        });
    }

};

export default register;
