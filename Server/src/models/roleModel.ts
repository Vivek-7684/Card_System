import connection from '../config/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface RoleRow extends RowDataPacket {
    id:   number;
    name: string;
}

export const getAllRoles = async (): Promise<RoleRow[]> => {
    const [rows] = await connection.execute<RoleRow[]>('SELECT id, name FROM UserRole ORDER BY name');
    return rows;
};

export const findRoleById = async (id: number): Promise<RoleRow | null> => {
    const [rows] = await connection.execute<RoleRow[]>('SELECT id, name FROM UserRole WHERE id = ?', [id]);
    return rows[0] ?? null;
};

export const findRoleByName = async (name: string): Promise<RoleRow | null> => {
    const [rows] = await connection.execute<RoleRow[]>('SELECT id, name FROM UserRole WHERE name = ?', [name]);
    return rows[0] ?? null;
};

export const insertRole = async (name: string): Promise<number> => {
    const [result] = await connection.execute<ResultSetHeader>(
        'INSERT INTO UserRole (name) VALUES (?)',
        [name],
    );
    return result.insertId;
};

export const attachPermissionsToRole = async (
    roleId: number,
    permIds: number[],
): Promise<void> => {
    if (permIds.length === 0) return;
    const values = permIds.map(pId => [roleId, pId]);
    await connection.query('INSERT IGNORE INTO Role_Permission (role_id, perm_id) VALUES ?', [values]);
};

/** Assign a single role to a user, replacing any previous role */
export const setUserRole = async (userId: number, roleId: number): Promise<void> => {
    await connection.execute('DELETE FROM User_Role WHERE user_id = ?', [userId]);
    await connection.execute(
        'INSERT INTO User_Role (user_id, role_id) VALUES (?, ?)',
        [userId, roleId],
    );
};

/** Apply per-user permission overrides (grant / deny) */
export const upsertUserPermissionOverride = async (
    userId: number,
    permId: number,
    isDenied: 0 | 1,
): Promise<void> => {
    await connection.execute(
        `INSERT INTO User_Direct_Permission (user_id, perm_id, is_denied)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE is_denied = ?`,
        [userId, permId, isDenied, isDenied],
    );
};