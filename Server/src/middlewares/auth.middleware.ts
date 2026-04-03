import { Request, Response, NextFunction } from "express";
const { verifyToken } = require('../utils/jwt.util');

export const CheckPermission = (requiredPermission: string) => {
    return (req: any, res: Response, next: NextFunction) => {
        try {
            const token = req.cookies.admin_token;
            if (!token) return res.status(401).json({ message: "Login Required" });

            const decoded = verifyToken(token);
            req.user = decoded;

            // Super Admin bypass everything or check specific permission
            const hasAccess = decoded.Role === 'SuperAdmin' || decoded.permissions.includes(requiredPermission);

            if (!hasAccess) {
                return res.status(403).json({ message: `Forbidden: No access to ${requiredPermission}` });
            }
            next();
        } catch (error) {
            res.status(401).json({ message: "Invalid Session" });
        }
    };
};