const roleModel = require('../models/roleModel');
import type { Request, Response } from "express";

const createRole = async (req: Request, res: Response) => {

    try {
        const { name } = req.body;
        await roleModel.createRole(name);
        res.status(201).json({ message: "Role is created" });
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }

};

module.exports = { createRole };