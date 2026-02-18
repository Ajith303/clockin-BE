import express from "express";
import attendanceController from "../controller/attendanceController.js";
import AuthMiddleware from "../middleware/authMiddleWare.js";

const router = express.Router();

// ✅ Check-in route
router.post("/checkin", AuthMiddleware, async (req, res) => {
    const result = await attendanceController.checkIn(req);
    res.status(result.code).send(result);
});

// ✅ Check-out route
router.put("/checkout", AuthMiddleware, async (req, res) => {
    const result = await attendanceController.checkOut(req);
    res.status(result.code).send(result);
});

// ✅ Update Task (🔥 Important)
router.put("/task", AuthMiddleware, async (req, res) => {
    const result = await attendanceController.updateTask(req);
    res.status(result.code).send(result);
});

router.put("/submit", AuthMiddleware, async (req, res) => {
    const result = await attendanceController.submitAttendance(req);
    res.status(result.code).send(result);
});


// ✅ lookup
router.get("/getEmpWithAttendance", AuthMiddleware, async (req, res) => {
    const result = await attendanceController.getEmpWithAttendance(req);
    res.status(result.code).send(result);
});

export default router;
