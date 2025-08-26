import Room from "../models/Room.js";

export const createRoom = async (req, res) => {
  try {
    const room = await Room.create(req.body);
    res.status(201).json(room);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const getRooms = async (req, res) => {
  try {
    const { type, status, minPrice, maxPrice } = req.query;
    const q = {};
    if (type) q.type = type;
    if (status) q.status = status;
    if (minPrice || maxPrice)
      q.price = {
        ...(minPrice ? { $gte: Number(minPrice) } : {}),
        ...(maxPrice ? { $lte: Number(maxPrice) } : {}),
      };
    const rooms = await Room.find(q).sort({ createdAt: -1 });
    res.json(rooms);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json(room);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) return res.status(404).json({ message: "Room not found" });
    res.json({ message: "Room deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
