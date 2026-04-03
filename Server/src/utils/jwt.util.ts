const jwt = require('jsonwebtoken');
require('dotenv').config();

const secretKey = process.env.SECRET_KEY;

const generateToken = (payload: object): string => {
    return jwt.sign(payload, secretKey, { expiresIn: '1d' });
}

const verifyToken = (token: string) => {
    return jwt.verify(token, process.env.SECRET_KEY as string);
};

module.exports = { generateToken, verifyToken };

