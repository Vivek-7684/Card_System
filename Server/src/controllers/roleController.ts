import { Request, Response } from 'express';
import { createRole, listRoles, assignRoleToUser } from '../services/RoleService';

export const create = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, permissionIds = [] } = req.body;
        const roleId = await createRole(name, permissionIds);
        res.status(201).json({ message: 'Role created', roleId });
    } catch (err: any) {
        res.status(err.statusCode ?? 500).json({ message: err.message });
    }
};

export const list = async (_req: Request, res: Response): Promise<void> => {
    try {
        const roles = await listRoles();
        res.status(200).json(roles);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};

/**
 * Assign a single role to a user.
 
 * overrides let the caller:
 *   - grant an extra permission not in the role  (action: 'grant')
 *   - restrict / deny a permission from the role (action: 'deny')
 */
export const assignAccess = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId, roleId, overrides = [] } = req.body;
        await assignRoleToUser(userId, roleId, overrides);
        res.status(200).json({ message: 'Access updated' });
    } catch (err: any) {
        res.status(err.statusCode ?? 500).json({ message: err.message });
    }
};