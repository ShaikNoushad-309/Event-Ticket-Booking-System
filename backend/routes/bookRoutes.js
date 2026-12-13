import express from 'express';
const router = express.Router();
import {adminOnly} from "../Middlewares/userAuth.js";
import {protect} from "../Middlewares/userAuth.js";
import {createBooking,getMyBookings,cancelBooking,getAllBookings} from "../controllers/bookingController.js";


router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings);
router.patch("/:id/cancel", protect, cancelBooking);
router.get("/", protect, adminOnly, getAllBookings);


export default router;