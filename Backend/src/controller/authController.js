import wrapAsync from '../utility/wrapAsync.js';
import { registerUserService, loginUserService } from '../services/authService.js';
import { cookieOptions as cookieConfig } from '../config/cookieconfig.js';
export const register = wrapAsync(async (req, res) => {
    const { name, email, password } = req.body;
    const { user, token } = await registerUserService(name, email, password);
    
    res.cookie('AcessToken', token, cookieConfig);

    res.status(201).json({ message: "you are registered" });
});

export const login = wrapAsync(async (req, res) => {
    const { email, password } = req.body;
    const { userData, token } = await loginUserService(email, password);
    //this userData is a complete mongoDB document eg:{ _id: , name:, password:}
    res.cookie('AcessToken', token, cookieConfig);

    res.status(200).json({message: "you are logined" });
});