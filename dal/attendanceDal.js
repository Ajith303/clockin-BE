import attendanceModel from "../model/attendanceModel.js";

const attendanceDal = {};

attendanceDal.attendanceCheckIn = async (req) => {
    try {
        const payload = new attendanceModel(req);
        const result = await payload.save();
        if (result) return { status: true, message: "success", data: result };
        return { status: false, message: "failed", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "Internal Server Error" };
    }
};

attendanceDal.findOpenAttendance = async (employeeId) => {
    try {
        return await attendanceModel.findOne({ 
            employeeId, 
            checkOutTime: null  // Checkout பண்ணல்லன்னு meaning
        });
    } catch (err) {
        return null;
    }
};

attendanceDal.findTodayAttendance = async (employeeId, date) => {
    try {
        return await attendanceModel.findOne({ employeeId, date });
    } catch (err) {
        return null;
    }
};

attendanceDal.attendanceCheckOut = async (id, data) => {
    try {
        const result = await attendanceModel.findByIdAndUpdate(
            id,
            data,
            { new: true }
        );

        if (result) {
            return { status: true, message: "success", data: result };
        }

        return { status: false, message: "failed", data: {} };
    } catch (err) {
        return { status: false, message: err ? err.message : "internal server error" };
    }
};

attendanceDal.updateTask = async (id, task) => {
    try {
        const result = await attendanceModel.findByIdAndUpdate(
            id,
            { task },
            { new: true }
        );

        if (result) return { status: true, data: result };
        return { status: false, message: "Task update failed" };

    } catch (err) {
        return { status: false, message: err.message };
    }
};


attendanceDal.submitAttendance = async (id) => {
    try {
        const result = await attendanceModel.findByIdAndUpdate(
            id,
            { submit: true },
            { new: true }
        );

        if (result) {
            return { status: true, data: result };
        }

        return { status: false, message: "Submit failed" };

    } catch (err) {
        return { status: false, message: err ? err.message : "Internal Server Error" };
    }
};

attendanceDal.getEmpWithAttendance = async () => {
    try {
        const result = await attendanceModel.aggregate([
            {
                $lookup: {
                    from: "employeedetails",
                    localField: "employeeId",
                    foreignField: "_id",
                    as: "employeeInfo"
                }
            },
            {
                $unwind: {
                    path: "$employeeInfo",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $group: {
                    _id: "$employeeId",
                    employeeName: { $first: "$employeeInfo.name" },
                    employeeRole: { $first: "$employeeInfo.role" },
                    attendance: {
                        $push: {
                            date:         "$date",
                            checkInTime:  "$checkInTime",
                            checkOutTime: "$checkOutTime",
                            totelHours:   "$totelHours",
                            task:         "$task",
                            submit:       "$submit"
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    employeeName: 1,
                    employeeRole: 1,
                    attendance:   1
                }
            },
            {
                $sort: { employeeName: 1 }
            }
        ]);

        if (result) return { status: true, data: result };
        return { status: false, data: [] };

    } catch (err) {
        return { status: false, message: err ? err.message : "Internal Server Error" };
    }
};




export default attendanceDal;
