import { findUserById } from "../doa/userDao.js";
import { verifyToken } from "../utility/jwt.js";

export const authMiddleware = async (req, res, next) => {
    const token = req.cookies.AcessToken; // match your cookie name!
    if (!token) return res.status(401).json({ message: "Unauthorized" });
    try {
        const decoded = verifyToken(token);
        const user = await findUserById(decoded.userId); // decoded.userId: decoded is a obj { which contain userId}
        if (!user) return res.status(401).json({ message: "Unauthorized" });
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized", error });
    }
};