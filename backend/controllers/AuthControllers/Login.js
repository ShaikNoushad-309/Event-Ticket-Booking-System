import jwt from 'jsonwebtoken';
import bcrypt from "bcryptjs";
import User from "../../models/User.js";

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please provide all the required fields" });
    }

    if (!process.env.SECRET_KEY) {
      throw new Error("SECRET_KEY is required");
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
    if (!existingUser) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, existingUser.password);
    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: existingUser._id }, process.env.SECRET_KEY, { expiresIn: "7h" });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ success: true, message: "User logged in successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to log in" });
  }
};

export default login;
