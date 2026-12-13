import express from 'express';
const router = express.Router();
import register from "../controllers/AuthControllers/register.js";
import login from "../controllers/AuthControllers/Login.js";
import logout from "../controllers/AuthControllers/logout.js";
import { protect } from '../Middlewares/userAuth.js';    
import isAuthenticated from '../controllers/AuthControllers/isAuthenticated.js';

router.post("/register", register);
router.post("/login", login);
router.post('/logout', logout);
router.get('/is_auth',protect,isAuthenticated);


export default router;