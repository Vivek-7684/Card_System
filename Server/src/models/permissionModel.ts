const connection = require('../config/db');

const createPermission = async (permission: string) => {
    await connection.execute("INSERT INTO permissions (name) VALUES (?)", [permission]);
    return;
};

module.exports = { createPermission };