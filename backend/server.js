import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import accountRoutes from "./routes/accountRoutes.js";
import areaRoutes from "./routes/areaRoutes.js"; 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api/accounts", accountRoutes);
app.use("/api/areas", areaRoutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
