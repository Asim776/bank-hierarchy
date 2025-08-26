import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
  CustomerName: String,
  AreaEntityId: Number,
  BranchEntityId: Number,
  AccountTitle: String
});

export default mongoose.model("Account", accountSchema, "accounts"); 