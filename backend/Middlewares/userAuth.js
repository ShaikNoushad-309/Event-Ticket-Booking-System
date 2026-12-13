import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "Please login to access this page" });
    }

    if (!process.env.SECRET_KEY) {
      throw new Error("SECRET_KEY is required");
    }

    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    if (!decodedToken.id) {
      return res.status(401).json({ success: false, message: "Invalid authentication token" });
    }
    req.user = { userId: decodedToken.id };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired authentication token" });
  }
};

export const adminOnly = async (req, res, next) => {
  try {
    const existingUser = await User.findById(req.user.userId).select("role");
    if (!existingUser) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    if (existingUser.role !== "admin") {
      return res.status(403).json({ success: false, message: "Only admins can access this page" });
    }
    req.user.role = existingUser.role;
    return next();
  } catch {
    return res.status(500).json({ success: false, message: "Unable to verify user role" });
  }
};

export default protect;