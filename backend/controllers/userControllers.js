import User from "../models/User.js";

export const getUserDetails = async (req, res) => {
  try {
    const existingUser = await User.findById(req.user.userId).select("name email role");
    if (!existingUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({
      success: true,
      message: "User details fetched successfully",
      currentUser: existingUser,
    });
  } catch {
    return res.status(500).json({ success: false, message: "Unable to fetch user details" });
  }
};