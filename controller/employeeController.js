import employeeDal from "../dal/employeeDal.js";
import tokenHelper from "../helper/tokenHelper.js";
import validator from "validator";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const employeeController = {};
const secretKey = process.env.SECRET_KEY;

employeeController.createEmployee = async (req) => {
    try {
        let body = req.body;

        if (!body.email) return { code: 400, status: false, message: "Email is required" };
        if (!body.password) return { code: 400, status: false, message: "Password is required" };
        if (!validator.isEmail(body.email)) return { code: 400, status: false, message: "Invalid Email" };

        let hashPassword = await bcrypt.hash(body.password, 10);
        body.password = hashPassword;

        let result = await employeeDal.createEmploye(body);

        if (result.status) return { code: 201, status: true, message: result.message, data: result.data };
        return { code: 400, status: false, message: result.message };

    } catch (err) {
        return { code: 500, status: false, message: err ? err.message : "Internal server error" };
    }
};

employeeController.getEmployee = async (req) => {
    try {
        let result = await employeeDal.getEmployee();

        if (result.status) return { code: 200, status: true, message: "Fetched successfully", data: result.data };
        return { code: 400, status: false, message: "Failed to fetch", data: {} };

    } catch (err) {
        return { code: 500, status: false, message: err ? err.message : "Internal server error" };
    }
};

employeeController.EmployeeLogin = async (req) => {
  try {
    const body = req.body;

    if (!body.email) return { code: 400, status: false, message: "Email is required" };
    if (!body.password) return { code: 400, status: false, message: "Password is required" };

    const findMail = await employeeDal.findMail(body.email);
    if (!findMail.status || !findMail.data) return { code: 400, status: false, message: "Invalid Email" };

    const user = findMail.data;

    const isMatch = await bcrypt.compare(body.password, user.password);
    if (!isMatch) return { code: 400, status: false, message: "Invalid Password" };

    // ✅ Use correct token generation function
    const token = tokenHelper.generateAccessToken(user._id, user.email, secretKey);

    // Attach token to user object for frontend
    const userData = user.toObject();
    userData.token = token;

    return { code: 200, status: true, message: "Login successful", data: userData };

  } catch (err) {
    return { code: 500, status: false, message: err?.message || "Internal server error" };
  }
};

employeeController.employeeUpdate = async (req) => {
    try {
        let body = req.body;

        if (!body.id) return { code: 400, status: false, message: "Id is required" };

        let result = await employeeDal.updateEmployee(body.id, body);

        if (result.status) return { code: 200, status: true, message: "Updated successfully", data: result.data };
        return { code: 400, status: false, message: "Update failed" };

    } catch (err) {
        return { code: 500, status: false, message: err ? err.message : "Internal server error" };
    }
};

employeeController.employeeDelete = async (req) => {
    try {
        const id = req.params.id;

        if (!id) return { code: 400, status: false, message: "Id is required" };

        const result = await employeeDal.deleteEmployee(id);

        if (result.status) return { code: 200, status: true, message: "Deleted successfully" };
        return { code: 404, status: false, message: "Employee not found" };

    } catch (err) {
        return { code: 500, status: false, message: err ? err.message : "Internal server error" };
    }
};

export default employeeController;