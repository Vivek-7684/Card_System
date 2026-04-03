import * as AuthModel from '../models/AuthModel';
import { safeCompare, hashPassword } from '../../src/utils/password.util';
import { generateToken } from '../../src/utils/jwt.util';
import AppError from '../../src/utils/AppError';

export const loginService = async (email: string, password: string): Promise<string> => {
    const user = await AuthModel.findUserByEmail(email);

    // safeCompare always runs bcrypt — prevents timing-based user enumeration
    const valid = await safeCompare(password, user?.hash_password ?? null);
    if (!valid) throw new AppError(401, 'Invalid email or password');

    const permissions = await AuthModel.fetchUserPermissions(user!.id);

    return generateToken({
        userId:      user!.id,
        username:    user!.username,
        role:        user!.role ?? 'User',
        permissions,
    });
};

export const registerService = async (
    name: string,
    email: string,
    password: string,
): Promise<{ id: number; name: string; email: string }> => {
    const existing = await AuthModel.findUserByEmail(email);
    if (existing) throw new AppError(409, 'Email already in use');

    const defaultRole = await AuthModel.findRoleByName('User');
    if (!defaultRole) throw new AppError(500, 'Default role not configured — contact an administrator');

    const hashed = await hashPassword(password);
    const userId = await AuthModel.createUser(name, email, hashed);
    await AuthModel.assignUserRole(userId, defaultRole.id);

    return { id: userId, name, email };
};