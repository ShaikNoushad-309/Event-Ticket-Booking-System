// export const register = ()=>{
//     console.log("Register function");
//     // return "hello"
// }
//
// export const add = (a,b) =>{
//     return a + b;
// }


import User from "../../models/User.js";

const register = async (req, res) => {
    // try {
    //     const { name, email, password, category } = req.body;
    //
    //     const user = new User({
    //         name,
    //         email,
    //         password,
    //         category
    //     });
    //      await user.save();
    //
    //     return res.status(200).json({
    //         message: "User registered successfully",
    //         user
    //     });
    //
    // } catch (error) {
    //     return res.status(400).json({
    //         message: error.message
    //     });
    // }

    try {
        const { name, email, password, category } = req.body;

        if(!name || !email || !password || !category) {
            return res.status(400).json({message:"Please enter all fields"});
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }
        if(password.length < 8)
            return res.status(400).json({message:"Password must be at least 8 characters"});

        // Counters: "should return false if email is already registered"
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ success: false, message: "Email already registered" });
        }

        return res.statusCode(200).json({message:"Successfully Registered"});

    } catch (error) {
        return res.statusCode(400).json({
            message: error.message
        });
    }

};

export default register;
