import type { Request, Response, NextFunction } from 'express';

import { z } from 'zod';

const validate = (schema: z.ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse(req.body);// will throw error if validation fail
        
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.flatten().fieldErrors });
        }
        next(error);
    }

}

module.exports = validate;