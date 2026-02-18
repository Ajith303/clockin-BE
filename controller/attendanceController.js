import attendanceDal from "../dal/attendanceDal.js";

const attendanceController = {};

attendanceController.checkIn = async (req) => {
    try {
        const employeeId = req.user._id;

        const now = new Date();
        const istTime = new Date(now.getTime() + (5 * 60 + 30) * 60000);
        const today = istTime.toISOString().split("T")[0];

        const existing = await attendanceDal.findTodayAttendance(employeeId, today);

        if (existing) {
            return { code: 400, status: false, message: "Already checked in today" };
        }

        const payload = {
            employeeId,
            date: today,
            checkInTime: istTime,
            checkOutTime: null,
            checkInStatus: true,
            totelHours: 0
        };

        const result = await attendanceDal.attendanceCheckIn(payload);

        if (result.status) {
            return { code: 200, status: true, message: "Checkin Successfully", data: result.data };
        }

        return { code: 400, status: false, message: "Checkin failed" };

    } catch (err) {
        return { code: 500, status: false, message: err.message };
    }
};

attendanceController.checkOut = async (req) => {
    try {
        const employeeId = req.user._id;

        const now = new Date();
        const istTime = new Date(now.getTime() + (5 * 60 + 30) * 60000);
        const today = istTime.toISOString().split("T")[0];

        const existing = await attendanceDal.findTodayAttendance(employeeId, today);

        if (!existing) {
            return { code: 400, status: false, message: "No check-in found for today" };
        }

        if (existing.checkOutTime) {
            return { code: 400, status: false, message: "Already checked out" };
        }

        const checkInTime = new Date(existing.checkInTime);
        const diffMs = istTime - checkInTime;
        const totalHours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));

        const updateData = {
            checkOutTime: istTime,
            checkInStatus: false,
            totelHours: totalHours
        };

        const result = await attendanceDal.attendanceCheckOut(existing._id, updateData);

        if (result.status) {
            return { code: 200, status: true, message: "Checkout Successfully", data: result.data };
        }

        return { code: 400, status: false, message: "Checkout failed" };

    } catch (err) {
        return { code: 500, status: false, message: err.message };
    }
};

attendanceController.updateTask = async (req) => {
    try {
        const employeeId = req.user._id;
        const { task } = req.body;

        if (!task || task.trim() === "") {
            return { code: 400, status: false, message: "Task is required" };
        }

        const now = new Date();
        const istTime = new Date(now.getTime() + (5 * 60 + 30) * 60000);
        const today = istTime.toISOString().split("T")[0];


        const existing = await attendanceDal.findTodayAttendance(employeeId, today);

        if (!existing) {
            return { code: 400, status: false, message: "Please check-in first" };
        }

        if (existing.submit) {
            return { code: 400, status: false, message: "Already submitted. Cannot edit task." };
        }

        const result = await attendanceDal.updateTask(existing._id, task);

        if (result.status) {
            return { code: 200, status: true, message: "Task updated", data: result.data };
        }

        return { code: 400, status: false, message: result.message };

    } catch (err) {
        return { code: 500, status: false, message: err.message };
    }
};


attendanceController.submitAttendance = async (req) => {
    try {
        const employeeId = req.user._id;

        const now = new Date();
        const istTime = new Date(now.getTime() + (5 * 60 + 30) * 60000);
        const today = istTime.toISOString().split("T")[0];

        const existing = await attendanceDal.findTodayAttendance(employeeId, today);

        if (!existing) {
            return { code: 400, status: false, message: "Please check-in first" };
        }

        if (!existing.checkOutTime) {
            return { code: 400, status: false, message: "Please complete checkout" };
        }

        if (!existing.task || existing.task.trim() === "") {
            return { code: 400, status: false, message: "Please enter task before submit" };
        }

        if (existing.submit) {
            return { code: 400, status: false, message: "Already submitted" };
        }

        const result = await attendanceDal.submitAttendance(existing._id);

        if (result.status) {
            return {
                code: 200,
                status: true,
                message: "Attendance Submitted Successfully",
                data: result.data
            };
        }

        return { code: 400, status: false, message: result.message };

    } catch (err) {
        return { code: 500, status: false, message: err.message };
    }
};


attendanceController.getEmpWithAttendance = async (req) => {
    try {
        const result = await attendanceDal.getEmpWithAttendance();

        if (result.status) {
            return { code: 200, status: true, message: "Fetched Successfully", data: result.data };
        }

        return { code: 400, status: false, message: "Failed to fetch", data: [] };

    } catch (err) {
        return { code: 500, status: false, message: err.message };
    }
};

export default attendanceController;
