import { Request, Response } from 'express';
import { createPermission, listGroupedPermissions } from '../services/PermissionService';

export const create = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, moduleId } = req.body;
        const permId = await createPermission(name, moduleId);
        res.status(201).json({ message: 'Permission created', permId });
    } catch (err: any) {
        res.status(err.statusCode ?? 500).json({ message: err.message });
    }
};

export const listGrouped = async (_req: Request, res: Response): Promise<void> => {
    try {
        const data = await listGroupedPermissions();
        res.status(200).json(data);
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
};