import {Router} from 'express';
import {protect} from "../Middlewares/userAuth.js";
import {getUserDetails} from "../controllers/userControllers.js";

const router = Router();

router.get('/getuser',protect,getUserDetails);

export default router;