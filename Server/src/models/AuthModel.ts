import { connection } from './../config/db';

import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface UserRow extends RowDataPacket {
    id: number;
    username: string;
    email: string;
    hash_password: string;
    role: string | null;
}

export interface PermissionRow extends RowDataPacket {
    permission: string;
}

export interface RoleRow extends RowDataPacket {
    id: number;
}

/** Fetch user + role name; returns null if not found */
export const findUserByEmail = async (email: string): Promise<UserRow | null> => {
    const [rows] = await connection.execute<UserRow[]>(
        `SELECT s.id, s.username, s.email, s.hash_password,
                r.name AS role
         FROM   School_User s
         LEFT JOIN User_Role ur ON s.id = ur.user_id
         LEFT JOIN UserRole  r  ON ur.role_id = r.id
         WHERE  s.email = ?`,
        [email],
    );
    return rows[0] ?? null;
};

/** Hybrid RBAC: role permissions minus denied overrides UNION granted direct permissions */
export const fetchUserPermissions = async (userId: number): Promise<string[]> => {
    const [rows] = await connection.execute<PermissionRow[]>(
        `SELECT DISTINCT p.name AS permission
         FROM   Permissions p
         JOIN   Role_Permission rp  ON p.id = rp.perm_id
         JOIN   User_Role ur        ON rp.role_id = ur.role_id AND ur.user_id = ?
         WHERE  p.id NOT IN (
             SELECT perm_id FROM User_Direct_Permission
             WHERE  user_id = ? AND is_denied = 1
         )
         UNION
         SELECT p.name AS permission
         FROM   Permissions p
         JOIN   User_Direct_Permission udp ON p.id = udp.perm_id
         WHERE  udp.user_id = ? AND udp.is_denied = 0`,
        [userId, userId, userId],
    );
    return rows.map(r => r.permission);
};

export const findRoleByName = async (name: string): Promise<RoleRow | null> => {
    const [rows] = await connection.execute<RoleRow[]>(
        'SELECT id FROM UserRole WHERE name = ?',
        [name],
    );
    return rows[0] ?? null;
};

export const createUser = async (
    name: string,
    email: string,
    hashedPassword: string,
): Promise<number> => {
    const [result] = await connection.execute<ResultSetHeader>(
        'INSERT INTO School_User (username, email, hash_password) VALUES (?, ?, ?)',
        [name, email, hashedPassword],
    );
    return result.insertId;
};

export const assignUserRole = async (userId: number, roleId: number): Promise<void> => {
    await connection.execute(
        'INSERT INTO User_Role (user_id, role_id) VALUES (?, ?)',
        [userId, roleId],
    );
};