import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({
  branchEntityId: Number,
  branchName: String
});

const areaSchema = new mongoose.Schema({
  areaEntityId: Number,
  areaName: String,
  branches: [branchSchema] 
});

export default mongoose.model("Area", areaSchema, "Area");
