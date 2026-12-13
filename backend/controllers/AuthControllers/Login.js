import jwt from 'jsonwebtoken';
import User from "../../models/User.js";

const login = async (req, res) => {

    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Please provide all the required fields" });
        }

        // const existingUser = await User.findOne({"email":email});

        const existingUser = await User.findOne({ email }); // left here!!!!!!

        if (!existingUser) {
            return res.status(400).json({ success: false, message: "User does not exist,register first" });
        }

        console.log("Existing user in DB: ", existingUser);
        if (! (password ===  existingUser.password)) {
            return res.status(400).json({ success: false, message: "Invalid password" });
        }
        const token = jwt.sign({ id: existingUser._id }, process.env.SECRET_KEY, { expiresIn: "7h" });

        res.cookie("token", token,
            {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });


        return res.json({ success: true, message: "User logged in successfully" });
    } catch (err) {
        return res.status(400).json({ success: false, message: `Error while logging in: ${err.message}` });
    }
};

export default login;
