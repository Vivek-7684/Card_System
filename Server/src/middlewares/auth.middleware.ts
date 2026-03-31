import { Request, Response, NextFunction } from "express";

const { verifyToken } = require('../utils/jwt.util');

interface adminUsertype extends Request {
    user: string;
}

const checkAdmin = (req: adminUsertype, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.admin_token;

        if (!token) {
            return res.status(401).json({ message: 'Authentication required. No token provided.' });
        }

        const decoded = verifyToken(token);

        req.user = decoded.Role;

        if (req.user !== 'admin') {
            return res.status(403).json({ message: 'Access denied. Admins only.' });
        }

        next();

    } catch (error: any) {
        res.status(401).json({ message: 'Invalid or expired token.' });
    }
}

module.exports = checkAdmin;