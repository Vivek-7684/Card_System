import jwt from 'jsonwebtoken';
import { JwtPayload } from '../types';

const SECRET = process.env.SECRET_KEY as string;

export const generateToken = (payload: JwtPayload): string =>
    jwt.sign(payload, SECRET, { expiresIn: '1d' });

export const verifyToken = (token: string): JwtPayload =>
    jwt.verify(token, SECRET) as JwtPayload;