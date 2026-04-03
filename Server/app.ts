import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';

import AuthRoutes from './src/routes/AuthRoutes';
import RoleRoutes from './src/routes/RoleRoutes';
import PermissionRoutes from './src/routes/PermissionRoutes';

dotenv.config();

const app = express();

app.use(cors({
    origin:      process.env.CLIENT_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',        AuthRoutes);
app.use('/api/roles',       RoleRoutes);
app.use('/api/permissions', PermissionRoutes);

// Global error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.statusCode ?? 500;
    res.status(status).json({ message: err.message ?? 'Internal server error' });
});

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;