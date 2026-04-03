import * as PermissionModel from '../models/PermissionModel';
import AppError from '../utils/AppError';

export const createPermission = async (name: string, moduleId?: number): Promise<number> => {
    const existing = await PermissionModel.findPermissionByName(name);
    if (existing) throw new AppError(409, `Permission '${name}' already exists`);

    const permId = await PermissionModel.insertPermission(name, moduleId);
    return permId;
};

export const listGroupedPermissions = () => PermissionModel.getGroupedPermissions();