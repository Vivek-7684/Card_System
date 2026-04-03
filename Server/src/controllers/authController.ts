import { Request, Response } from 'express';
import { AuthRequest } from '../types';
import { loginService, registerService } from '../services/AuthService';

const COOKIE_OPTIONS = {
    maxAge:   86_400_000, // 24 h
    httpOnly: true,
    secure:   true,
    sameSite: 'none' as const,
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const token = await loginService(email, password);

        res.cookie('admin_token', token, COOKIE_OPTIONS);
        res.status(200).json({ message: 'Logged in successfully' });
    } catch (err: any) {
        const status = err.statusCode ?? 500;
        res.status(status).json({ message: err.message });
    }
};

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;
        const user = await registerService(name, email, password);
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (err: any) {
        const status = err.statusCode ?? 500;
        res.status(status).json({ message: err.message });
    }
};

export const me = (req: AuthRequest, res: Response): void => {
    res.status(200).json({ user: req.user });
};

export const logout = (_req: Request, res: Response): void => {
    res.clearCookie('admin_token', {
        httpOnly: true,
        secure:   true,
        sameSite: 'none',
    });
    res.status(200).json({ message: 'Logged out successfully' });
};