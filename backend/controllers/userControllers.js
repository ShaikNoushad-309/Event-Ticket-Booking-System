import User from "../models/User.js";


export const getUserDetails = async (req,res) => {
    try {
        const {userId} = req.user;
        console.log("User Id in getUserDetails(): ", userId);
        if (!userId) {
            return res.status(400).json({success: false, message: "User not found"});
        }
        const existingUser = await User.findById(userId);

        return res.status(200).json({success: true, message: "User details fetched successfully", currentUser: existingUser});
    }catch (err) {
        console.log("Error in getUserDetails: ", err);
        return res.status(400).json({success: false, message: `Error while fetching user details: ${err.message}`});
    }
}