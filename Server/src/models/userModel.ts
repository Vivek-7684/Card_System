const connection = require('../config/db');

const getUserWithPermissions = async (email: any) => {
    // 1. Get User Basic Info + Role
    const [userRows] = await connection.execute(`
        SELECT s.id, s.username, s.email, s.hash_password, r.name as role
        FROM School_User s
        LEFT JOIN User_Role ur ON s.id = ur.user_id
        LEFT JOIN UserRole r ON ur.role_id = r.id
        WHERE s.email = ?
    `, [email]);

    if ((userRows as any[]).length === 0) return null;
    const user = (userRows as any[])[0];

    // 2. Hybrid Permission Query (RBAC + Exceptions Permissions)
    const [permRows] = await connection.execute(`
        SELECT DISTINCT p.name AS permission
        FROM School_User s
        JOIN User_Role ur ON s.id = ur.user_id
        JOIN Role_Permission rp ON ur.role_id = rp.role_id
        JOIN Permissions p ON rp.perm_id = p.id
        WHERE s.email = ? 
        AND p.id NOT IN (
            SELECT perm_id FROM User_Direct_Permission 
            WHERE user_id = s.id AND is_denied = TRUE
        )
        UNION
        SELECT p.name AS permission
        FROM School_User s
        JOIN User_Direct_Permission udp ON s.id = udp.user_id
        JOIN Permissions p ON udp.perm_id = p.id
        WHERE s.email = ? AND udp.is_denied = FALSE
    `, [email, email]);

    return {
        ...user,
        permissions: (permRows as any[]).map((row: any) => row.permission)
    };
};

const findRole = async (roleName: string) => {
    const [rows] = await connection.execute(
        'SELECT id FROM UserRole WHERE name = ?', [roleName]
    );
    return rows;
};

const createUser = async (name: string, email: string, password: string) => {
    const [result]: any = await connection.execute(
        'INSERT INTO School_User (username, email, hash_password) VALUES (?, ?, ?)',
        [name, email, password]
    );
    return { id: result.insertId, name, email };
};

const createUserRole = async (userId: number, roleId: number) => {
    await connection.execute(
        'INSERT INTO User_Role (user_id, role_id) VALUES (?, ?)',
        [userId, roleId]
    );
};

module.exports = { getUserWithPermissions, findRole, createUser, createUserRole };