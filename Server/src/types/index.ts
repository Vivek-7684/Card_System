export interface school_user {
    email: string,
    password: string,
    user_role?: 'admin' | 'user'
}
import { Request } from 'express';

export interface JwtPayload {
    userId:      number;
    username:    string;
    role:        string;
    permissions: string[];
}

export interface AuthRequest extends Request {
    user?: JwtPayload;
}

export interface UserOverride {
    permId:  number;
    action: 'grant' | 'deny';
}