import Booking from "../models/Booking.js";
import Room from "../models/Room.js";
import User from "../models/User.js";

const overlapFilter = (checkIn, checkOut) => ({
  $or: [
    { checkIn: { $lt: checkOut }, checkOut: { $gt: checkIn } }, // overlap rule
  ],
});

export const createBooking = async (req, res) => {
  try {
    const { roomId, checkIn, checkOut } = req.body;
    const ci = new Date(checkIn);
    const co = new Date(checkOut);
    if (
      !(ci instanceof Date) ||
      !(co instanceof Date) ||
      isNaN(ci) ||
      isNaN(co) ||
      ci >= co
    ) {
      return res.status(400).json({ message: "Invalid dates" });
    }

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: "Room not found" });

    // Check overlap
    const clash = await Booking.findOne({
      room: roomId,
      status: "confirmed",
      ...overlapFilter(ci, co),
    });

    if (clash)
      return res
        .status(400)
        .json({ message: "Room already booked for that range" });

    // Simple nightly calc (24h chunks)
    const nights = Math.ceil((co - ci) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.price;

    const booking = await Booking.create({
      user: req.user.id,
      room: roomId,
      checkIn: ci,
      checkOut: co,
      totalPrice,
      status: "confirmed",
    });

    res.status(201).json(booking);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("room", "roomNumber type price")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("room", "roomNumber type price")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Only owner or admin can cancel
    const isOwner = booking.user.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin)
      return res.status(403).json({ message: "Forbidden" });

    booking.status = "cancelled";
    await booking.save();
    res.json({ message: "Booking cancelled" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
