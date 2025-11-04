import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import roomRoutes from "./routes/roomRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/hotel-booking")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/rooms", roomRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
