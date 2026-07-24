import { Router } from "express";
import {
    getBooking,
    getBookingsById,
    postBooking
} from "../controller/bookingController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getBooking);
router.get("/:id", getBookingsById);
router.post("/", authMiddleware, postBooking);

export default router;