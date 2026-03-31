const connection = require('../config/db');

const createRole = async (role: string) => {
    await connection.execute(`insert into UserRole(name) Values (?)`, [role]);
    return;
}

module.exports = { createRole };