const connection = require('../config/db');

const permissionModel = {
    // 1. Get Grouped Permissions 
    getGroupedPermissions: async () => {
        const [rows] = await connection.execute(`
            SELECT m.name as module_name, p.id as perm_id, p.name as perm_name
            FROM Permission_Modules m
            JOIN Permissions p ON m.id = p.module_id
            ORDER BY m.name
        `);
        return rows.reduce((acc: any, row: any) => {
            if (!acc[row.module_name]) acc[row.module_name] = [];
            acc[row.module_name].push({ id: row.perm_id, name: row.perm_name });
            return acc;
        }, {});
    },

    // 2. The Hybrid Magic: Calculate Role Permissions + User Overrides
    calculateFinalPermissions: async (userId: number) => {
        const [rows] = await connection.execute(`
            SELECT DISTINCT p.name FROM Permissions p
            LEFT JOIN Role_Permission rp ON p.id = rp.perm_id
            LEFT JOIN User_Role ur ON rp.role_id = ur.role_id AND ur.user_id = ?
            LEFT JOIN User_Direct_Permission udp ON p.id = udp.perm_id AND udp.user_id = ?
            WHERE (ur.user_id IS NOT NULL AND (udp.is_denied IS NULL OR udp.is_denied = 0))
               OR (udp.user_id IS NOT NULL AND udp.is_denied = 0)
        `, [userId, userId]);
        return rows.map((r: any) => r.name);
    },

    createPermission: async (name: string) => {
        await connection.execute('INSERT INTO Permissions (name) VALUES (?)', [name]);
    }
};

module.exports = permissionModel;