import tokenHelper from "../helper/tokenHelper.js";
import employeeModel from "../model/employeeModel.js";
import allowedPath from "../helper/allowedPath.js";
import dotenv from "dotenv";
import url from "url";

dotenv.config();
const secretKey = process.env.SECRET_KEY;

const AuthMiddleWare = async (req, res, next) => {
    try {
        const pathname = url.parse(req.originalUrl).pathname;
        if (allowedPath.includes(pathname)) {
            return next();
        }

        const authorization = req.headers.authorization;
        if (!authorization) {
            return res.status(403).send({
                status: false,
                message: "Token missing in headers",
            });
        }

        const token = authorization.split(" ")[1];
        if (!token) {
            return res.status(403).send({
                status: false,
                message: "Token format invalid",
            });
        }

        const decode = tokenHelper.verifyAccessToken(token, secretKey);
        if (!decode || !decode.userId) {
            return res.status(401).send({
                status: false,
                message: "Invalid token or user not found",
            });
        }

        const userData = await employeeModel.findById(decode.userId);
        if (!userData) {
            return res.status(401).send({
                status: false,
                message: "User not found in database",
            });
        }

        req.user = userData;

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                code: 401,
                status: false,
                message: "Token expired, please login again",
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(403).json({
                code: 403,
                status: false,
                message: "Invalid token",
            });
        }

        return res.status(500).json({
            code: 500,
            status: false,
            message: "AuthMiddlewareError",
            data: error.message,
        });
    }
};

export default AuthMiddleWare;
