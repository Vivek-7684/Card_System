const userModel = require('../models/userModel');
const { hashPassword, comparePassword } = require('../utils/password.util');
const { generateToken } = require('../utils/jwt.util');
const AppError = require('../utils/AppError');

const loginService = async (email: any, password: any) => {

    const user = await userModel.getUserWithRolesandPermissions(email);

    if (!user || !(await comparePassword(password, user.hash_password))) {
        throw new Error('Wrong Email or Password. Please Provide Valid Email and Password.');
    }

    //generate token
    const token = generateToken({
        userId: user.id,
        role: user.role,
        permissions: user.permissions
    });

    return token;
}

const registerService = async (name: any, email: any, password: any) => {

    const existingUser = await userModel.getUserWithRolesandPermissions(email);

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