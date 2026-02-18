import employeeModel from "../model/employeeModel.js"; // ✅ Only employee model

const employeeDal = new Object();

employeeDal.createEmploye = async (req) => {
    try {
        let payload = new employeeModel(req);
        let result = await payload.save();
        if (result) return { status: true, message: "created", data: result };
        return { status: false, message: "failed", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "internal server error" };
    }
};

employeeDal.getEmployee = async () => {
    try {
        let result = await employeeModel.find();
        if (result) return { status: true, message: "fetched successfully", data: result };
        return { status: false, message: "failed", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "internal server error" };
    }
};

employeeDal.findMail = async (email) => {
    try {
        let result = await employeeModel.findOne({ email });
        if (result) return { status: true, message: "mail found", data: result };
        return { status: false, message: "Invalid Email", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "internal server error" };
    }
};

employeeDal.updateEmployee = async (id, data) => {
    try {
        const result = await employeeModel.findByIdAndUpdate(id, data, { new: true });
        if (result) return { status: true, message: "updated successfully", data: result };
        return { status: false, message: "failed", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "internal server error" };
    }
};

employeeDal.deleteEmployee = async (id) => {
    try {
        const result = await employeeModel.findByIdAndDelete(id);
        if (result) return { status: true, data: result };
        return { status: false, data: null };
    } catch (err) {
        return { status: false, message: err.message };
    }
};

export default employeeDal; // ✅ Only employee dal export