// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// dotenv.config();
// import User from "../models/User.js";

// export const protect = async (req, res, next) => {
//     console.log("In userAuth middleware");

//     try {
//         console.log("Req: ", req.headers);
//         const { token } = req.headers.cookie ? Object.fromEntries(req.headers.cookie.split('; ').map(c => c.split('='))) : {};

//         if (!token) {
//             return res.status(401).json({ success: false, message: "Please login to access this page" });
//         }

//         const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
//         if (decodedToken.id) {
//             console.log("Decoded Token: ", decodedToken);
//             req.user = { userId: decodedToken.id };
//             console.log("User id in req.user: ", req.user.userId);
//             console.log("Successfully verified token, user id: ", decodedToken.id);
//         } else {
//             return res.status(401).json({ success: false, message: "User id not found in token" });
//         }
//         next();
//     } catch (err) {
//         return res.status(401).json({ success: false, message: `Error while verifying token: ${err.message}` });
//     }
// }



// export const adminOnly = async (req, res, next) => {
//     // adminOnly T1: "user is not an admin"
//     console.log("In adminOnly middleware");
//     console.log("req.user in adminOnly: ", req.user);

//     const existingUser = await User.findById(req.user.userId);
//     req.user = { ...req.user, role: existingUser.role };
//     console.log("Existing user in DB: ", existingUser);
//     console.log("req.user in adminOnly: ", req.user);

//     if (req.user?.role !== "admin")
//         return res.status(401).json({ success: false, message: "Only admins can access this page" });

//     // adminOnly T2: "user is an admin"
//     next();
// };

// export default protect;

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    console.log("In userAuth middleware");

    try {
        console.log("Req: ", req);
        console.log("Req: ", req.cookies);
        const {token} = req.cookies;

        if (!token) {
            return res.status(401).json({ success: false, message: "Please login to access this page" });
        }

        const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
        if (decodedToken.id) {
            console.log("Decoded Token: ", decodedToken);
            req.user = { userId: decodedToken.id };
            console.log("User id in req.user: ", req.user.userId);
            console.log("Successfully verified token, user id: ", decodedToken.id);
        } else {
            return res.status(401).json({ success: false, message: "User id not found in token" });
        }
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: `Error while verifying token: ${err.message}` });
    }
}



export const adminOnly = async (req, res, next) => {
    // adminOnly T1: "user is not an admin"
    console.log("In adminOnly middleware");
    console.log("req.user in adminOnly: ", req.user);

    const existingUser = await User.findById(req.user.userId);
    req.user = { ...req.user, role: existingUser.role };
    console.log("Existing user in DB: ", existingUser);
    console.log("req.user in adminOnly: ", req.user);

    if (req.user?.role !== "admin")
        return res.status(401).json({ success: false, message: "Only admins can access this page" });

    // adminOnly T2: "user is an admin"
    next();
};

export default protect;