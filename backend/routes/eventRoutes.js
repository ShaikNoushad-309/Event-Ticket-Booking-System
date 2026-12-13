import express from 'express';
const router = express.Router();
import {getEvents,getEventById,createEvent,updateEvent,deleteEvent} from '../controllers/EventControllers.js';
import {adminOnly} from "../Middlewares/userAuth.js";
import {protect} from "../Middlewares/userAuth.js";


router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/", protect, adminOnly, createEvent);
router.put("/:id", protect, adminOnly, updateEvent);
router.delete("/:id", protect, adminOnly, deleteEvent);


export default router;