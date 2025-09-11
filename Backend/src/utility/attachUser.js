import { findUserById } from "../doa/userDao.js";
import { verifyToken } from "../utility/jwt.js";

export const attachUser = async (req, res, next) => {
    const token = req.cookies.AcessToken;
    if (!token) return next();

    try {
        const decoded = verifyToken(token);
        const user = await findUserById(decoded.userId);
        if (user) req.user = user;
        next();
    } catch (error) {
        next();
    }
};