import express from "express";
import Room from "../models/roomModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const rooms = await Room.find();
  res.json(rooms);
});

router.post("/create", async (req, res) => {
  const room = await Room.create(req.body);
  res.json(room);
});

router.put("/book/:id", async (req, res) => {
  const room = await Room.findByIdAndUpdate(
    req.params.id,
    { booked: true, bookingDetails: req.body },
    { new: true }
  );
  res.json(room);
});

export default router;
