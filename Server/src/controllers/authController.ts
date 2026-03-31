const { registerService, loginService } = require('../services/authService');

import type { Request, Response } from "express";
import type { funlandd_user } from "../types/admin";

interface adminUsertype extends Request {
    user: string;
}

const loginAdmin = async (
    req: Request<{}, {}, funlandd_user>,
    res: Response
) => {
    try {
        const { email, password } = req.body;

        const token = await loginService(email, password);

        res.cookie('admin_token', token, {
            maxAge: 86400000,
            httpOnly: true, // secure from client scripting 
            secure: true, // secure with https
            sameSite: 'none'
        });

        res.status(200).json({ message: "logged in" });
    } catch (error: any) {
        res.status(401).json({ message: error.message });
    }
};

const checkLoggedInStatus = (req: adminUsertype, res: Response) => {
    res.status(200).json({
        role: req.user,
        message: "Admin is Logged in"
    })
}

const UserRegister = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json(
                { message: "Missing Fields: name, email, and password are required" }
            );
        }

        await registerService(name, email, password);

        res.status(201).json({
            message: "User registered successfully",
            user: { name, email }
        });

    } catch (error: any) {
        res.status(500).json({ message: error.message || "Registration failed" });
    }
};

const logout = (req: Request, res: Response) => {
    try {
        res.clearCookie('admin_token', {
            httpOnly: true,
            secure: true,
            sameSite: 'none'
        });
        res.status(200).json({ message: "logout successful" });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
}



module.exports = { loginAdmin, logout, checkLoggedInStatus, UserRegister };