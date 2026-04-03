const userModel = require('../models/userModel');
const { hashPassword, comparePassword } = require('../utils/password.util');
const { generateToken } = require('../utils/jwt.util');
const AppError = require('../utils/AppError');

const loginService = async (email: any, password: any) => {
    const user = await userModel.getUserWithPermissions(email);

    if (!user || !(await comparePassword(password, user.hash_password))) {
        throw new Error('Invalid Email or Password.');
    }

    // Embed the calculated permissions into the JWT
    const token = generateToken({
        userId: user.id,
        username: user.username,
        role: user.role,   
        permissions: user.permissions // Array e.g. ['user_view', 'user_delete']
    });

    return token;
};

const registerService = async (name: any, email: any, password: any) => {

    const existingUser = await userModel.getUserWithPermissions(email);

    if (existingUser) {
        throw new AppError(404, "User Already Exists.Please try with another email");
    }

    const hasedPassword = await hashPassword(password);

    const roleRows: any = await userModel.findRole('User');

    if (!roleRows || roleRows.length === 0) {
        throw new AppError(500, "Default role not found");
    }

    const roleId = roleRows[0].id;

    const newUser = await userModel.createUser(name, email, hasedPassword);

    await userModel.createUserRole(newUser.id, roleId);

    return newUser;

}

module.exports = { loginService, registerService };