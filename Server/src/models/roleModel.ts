const connection = require('../config/db');

const createRole = async (role: string) => {
    await connection.execute(`insert into UserRole(name) Values (?)`, [role]);
    return;
}

const assignRoleToUser = async (role_id: number, user_id: number) => {
    await connection.execute(`INSERT INTO User_Role(role_id, user_id) VALUES (?, ?)`, [role_id, user_id]);
    return;
}

const CheckRoleExists = async (role_id: number, user_id: number) => {
    await connection.execute(`Select * from User_Role where role_id = ? and user_id = ? `, [role_id, user_id]);
    return;
}

module.exports = { createRole, assignRoleToUser, CheckRoleExists };