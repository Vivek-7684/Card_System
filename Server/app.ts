require('dotenv').config();
import { Request, Response } from "express";
const express = require('express');
const cors = require('cors');
const AuthRoutes = require('./src/routes/AuthRoutes.ts');
const PermissionRoutes = require('./src/routes/PermissionRoutes');
const RoleRoutes = require('./src/routes/RoleRoutes');
const AdminRoutes = require('./src/routes/AdminRoutes');
const cookieParser = require('cookie-parser');
const path = require("path");

// const helmet = require('helmet');

const app = express();

app.use(cookieParser());

app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));

// app.use(helmet());

app.use("/admin", AdminRoutes);

app.use(
    "/uploads",
    express.static(path.join("uploads"))
);


app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "api is working" })
});

app.use(cookieParser());

app.use("/auth", AuthRoutes);

app.use("/permission", PermissionRoutes);

app.use("/role", RoleRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server Started at 3000");
})
