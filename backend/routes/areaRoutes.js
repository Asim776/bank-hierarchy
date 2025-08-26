import express from "express";
import Area from "../models/Area.js";

const router = express.Router();

// GET all areas with their branches
router.get("/", async (req, res) => {
  try {
    const areas = await Area.find();
    res.json(areas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
