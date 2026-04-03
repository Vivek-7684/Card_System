import * as RoleModel from '../models/roleModel';
import { UserOverride } from '../types/index';
import AppError from '../utils/AppError';

export const createRole = async (name: string, permIds: number[] = []): Promise<number> => {
    const existing = await RoleModel.findRoleByName(name);
    if (existing) throw new AppError(409, `Role '${name}' already exists`);

    const roleId = await RoleModel.insertRole(name);
    await RoleModel.attachPermissionsToRole(roleId, permIds);
    return roleId;
};

export const listRoles = () => RoleModel.getAllRoles();

/**
 * Overrides support both extra-grant and restrict/deny.
 */

export const assignRoleToUser = async (
    userId:    number,
    roleId:    number,
    overrides: UserOverride[] = [],
): Promise<void> => {
    const role = await RoleModel.findRoleById(roleId);
    if (!role) throw new AppError(404, 'Role not found');

    await RoleModel.setUserRole(userId, roleId);

    for (const o of overrides) {
        await RoleModel.upsertUserPermissionOverride(
            userId,
            o.permId,
            o.action === 'deny' ? 1 : 0,
        );
    }
};