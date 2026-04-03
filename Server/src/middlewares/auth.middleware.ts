import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { AuthRequest } from '../types';

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
        const token = req.cookies?.admin_token;
        if (!token) {
            res.status(401).json({ message: 'Login required' });
            return;
        }
        req.user = verifyToken(token);
        next();
    } catch {
        res.status(401).json({ message: 'Invalid or expired session' });
    }
};

export const requirePermission = (permission: string) =>
    (req: AuthRequest, res: Response, next: NextFunction): void => {
        try {
            const token = req.cookies?.admin_token;
            if (!token) {
                res.status(401).json({ message: 'Login required' });
                return;
            }

            const decoded = verifyToken(token);
            req.user = decoded;

            const isSuperAdmin = decoded.role === 'SuperAdmin';
            const hasPermission = decoded.permissions.includes(permission);

            if (!isSuperAdmin && !hasPermission) {
                res.status(403).json({ message: `Forbidden: missing permission '${permission}'` });
                return;
            }

            next();
        } catch {
            res.status(401).json({ message: 'Invalid or expired session' });
        }
    };