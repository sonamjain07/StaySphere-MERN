import { Router } from "express";
import {
    getRooms,
    getRoomsById,
    postRooms,
    updateRooms,
    deleteRooms
} from "../controller/roomController.js";

import upload from "../middleware/multer.js";

const router = Router();

router.get("/", getRooms);
router.get("/:id", getRoomsById);

router.post("/", upload.single("image"), postRooms);

router.put("/:id", upload.single("image"), updateRooms);

router.delete("/:id", deleteRooms);

export default router;