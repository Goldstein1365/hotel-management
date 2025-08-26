import { Router } from "express";
import {
  createRoom,
  getRooms,
  getRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";
import { protect, restrictTo } from "../middleware/auth.js";

const router = Router();

router.get("/", getRooms);
router.get("/:id", getRoom);

router.post("/", protect, restrictTo("admin"), createRoom);
router.patch("/:id", protect, restrictTo("admin"), updateRoom);
router.delete("/:id", protect, restrictTo("admin"), deleteRoom);

export default router;
