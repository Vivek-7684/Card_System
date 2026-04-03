const permissionModel = require('../models/permissionModel');
import type { Request, Response } from "express";

const createPermission = async (req: Request, res: Response) => {

    try {
        const { name } = req.body;
        await permissionModel.createPermission(name);
        res.status(201).json({ message: "Permission is created" });
    } catch (err: any) {
        res.status(500).json({ message: err.message })
    }

};


module.exports = { createPermission };