import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const tokenHelper = {};

const expireTime = process.env.EXPIRE_TIME || "1d";

// ✅ fixed typo 'genarateAccessToken' -> 'generateAccessToken'
tokenHelper.generateAccessToken = (userId, email, secretKey) => {
    return jwt.sign({ userId, email }, secretKey, { expiresIn: expireTime });
};

tokenHelper.verifyAccessToken = (token, secretKey) => {
    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        console.error("Error verifying token:", error);
        return null;
    }
};

tokenHelper.decodeAccessToken = (token) => {
    try {
        return jwt.decode(token);
    } catch (error) {
        console.error("Error decoding token:", error);
        return null;
    }
};

export default tokenHelper;
