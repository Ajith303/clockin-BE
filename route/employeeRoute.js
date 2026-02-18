import express from "express"
const employeeRoute = express.Router()
import employeeController from "../controller/employeeController.js"

employeeRoute.post("/create", async (req, res) => {
    let result = await employeeController.createEmployee(req)
    res.status(result.code).send(result)
})

employeeRoute.post("/login",async(req,res)=>{
    let result = await employeeController.EmployeeLogin(req)
    res.status(result.code).send(result)
})

employeeRoute.get ("/get",async(req,res)=>{
    let result = await employeeController.getEmployee(req)
    res.status(result.code).send(result)
})

employeeRoute.put("/update",async(req,res)=>{
    let result = await employeeController.employeeUpdate(req)
    res.status(result.code).send(result)
})

employeeRoute.delete("/delete/:id", async (req, res) => {
    let result = await employeeController.employeeDelete(req)
    res.status(result.code).send(result)
})


export default employeeRoute


