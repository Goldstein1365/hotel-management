import { Router } from "express";
import {
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
} from "../controllers/bookingController.js";
import { protect, restrictTo } from "../middleware/auth.js";

const router = Router();

router.post("/", protect, createBooking);
router.get("/mine", protect, getMyBookings);
router.get("/", protect, restrictTo("admin"), getAllBookings);
router.patch("/:id/cancel", protect, cancelBooking);

export default router;
