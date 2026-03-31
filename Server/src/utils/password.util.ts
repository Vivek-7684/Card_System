const bcrypt = require('bcrypt');

const saltRounds = 10;

const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(password, saltRounds);
}

const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return bcrypt.compare(password, hash);
}

module.exports = { hashPassword, comparePassword };
