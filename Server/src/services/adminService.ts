const connection = require('../config/db');

const adminService = {
    // Create a role and link multiple permissions
    createRole: async (roleName: string, permIds: any) => {
        const [role] = await connection.execute('INSERT INTO UserRole (name) VALUES (?)', [roleName]);
        const roleId = role.insertId;

        if (permIds.length > 0) {
            const values = permIds.map((pId: number) => [roleId, pId]);
            await connection.query('INSERT INTO Role_Permission (role_id, perm_id) VALUES ?', [values]);
        }
        return roleId;
    },

    // Grant or Deny specific action to one user
    applyUserOverride: async (userId: number, permId: number, action: any) => {
        const isDenied = action === 'deny' ? 1 : 0;
        await connection.execute(`
            INSERT INTO User_Direct_Permission (user_id, perm_id, is_denied)
            VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE is_denied = ?
        `, [userId, permId, isDenied, isDenied]);
    },

    // Enforce Single role assignment
    assignRoleToUser: async (userId: number, roleId: number) => {
        await connection.execute('DELETE FROM User_Role WHERE user_id = ?', [userId]);
        await connection.execute('INSERT INTO User_Role (user_id, role_id) VALUES (?, ?)', [userId, roleId]);
    }
};

module.exports = adminService;