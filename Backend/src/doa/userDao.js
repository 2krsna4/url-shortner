import User from '../model/usermodel.js';

export const createUser = async (userData) => {
    return await User.create(userData);
};

export const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

export const findUserById = async (id) => {
    return await User.findById(id);
};

export const updateUser = async (id, updateData) => {
    return await User.findByIdAndUpdate(id, updateData, { 
        new: true,
        runValidators: true 
    });
};

export const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};