import mongoose from "mongoose";

const { Schema } = mongoose;

const employeeDetailsSchema = new Schema(
  {
    name: { type: String, default: null },
    email: { type: String, default: null },
    password: { type: String, default: null },
    role: { type: String, enum: ["manager", "employee", "admin"], default: "employee" },
  },
  { timestamps: true }
);

const employeeModel = mongoose.model("employeedetails", employeeDetailsSchema);

export default employeeModel;
