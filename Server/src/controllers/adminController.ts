import { Request, Response } from "express";
const connection = require('../config/db');
const permissionModel = require('../models/permissionModel');

export const createRoleWithPermissions = async (req: Request, res: Response) => {
    const { roleName, permissionIds } = req.body;
    try {
        const [role] = await connection.execute('INSERT INTO UserRole (name) VALUES (?)', [roleName]);
        const roleId = role.insertId;

        const values = permissionIds.map((pId: number) => [roleId, pId]);
        await connection.query('INSERT INTO Role_Permission (role_id, perm_id) VALUES ?', [values]);

        res.status(201).json({ message: "Role created successfully" });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
};

export const assignUserAccess = async (req: Request, res: Response) => {
    const { userId, roleId, overrides } = req.body;
    try {
        await connection.execute('DELETE FROM User_Role WHERE user_id = ?', [userId]);
        await connection.execute('INSERT INTO User_Role (user_id, role_id) VALUES (?, ?)', [userId, roleId]);

        if (overrides) {
            for (const o of overrides) {
                const isDenied = o.action === 'deny' ? 1 : 0;
                await connection.execute(`
                    INSERT INTO User_Direct_Permission (user_id, perm_id, is_denied)
                    VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE is_denied = ?
                `, [userId, o.permId, isDenied, isDenied]);
            }
        }

        res.status(200).json({ message: "Access updated" });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};

export const fetchGroupedList = async (req: Request, res: Response) => {
    try {
        const data = await permissionModel.getGroupedPermissions();
        res.json(data);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};