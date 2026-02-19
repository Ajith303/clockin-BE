import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    date: { type: String, default: null },
    checkInTime: { type: Date, default: null },
    checkOutTime: { type: Date, default: null },
    checkInStatus: { type: String, default: null },
    totelHours: { type: Number, default: null },
    task: { type: String, default: null },
    submit: { type: Boolean, default: false }
});

const attendanceModel = mongoose.model("attendance", attendanceSchema);
export default attendanceModel;
