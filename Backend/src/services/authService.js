import bcrypt from 'bcrypt';
import { createUser, findUserByEmail } from '../doa/userDao.js';
import { signToken } from '../utility/jwt.js';

export const registerUserService = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);  //used to hash password and then save
    const user = await createUser({ name, email, password: hashedPassword });
    const token = signToken({ userId: user._id });
    return { user, token };
};

export const loginUserService = async (email, password) => {
    const userData = await findUserByEmail(email);
    // console.log("this is one::::::::" +userData);
    if (!userData) {
        throw new Error('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(password, userData.password);
    if (!isValidPassword) {
        throw new Error('Invalid credentials');
    }

    const token = signToken({ userId: userData._id });
    return { userData, token };
};