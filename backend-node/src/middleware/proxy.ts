import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

// Extend Express Request type to include user property
declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

// Middleware for authentication
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    jwt.verify(token, secretKey, (err: any, decoded: any) => {
        if (err) {
            return res.status(403).json({ message: 'Forbidden' });
        }
        req.user = decoded;
        next();
    });
};

// Middleware for rate limiting
const rateLimit = (req: Request, res: Response, next: NextFunction) => {
    // Implement rate limiting logic here
    next();
};

// Proxy middleware (currently a pass-through)
export const proxyMiddleware = (req: Request, res: Response, next: NextFunction) => {
    // Add any proxy logic here if needed
    next();
};

export default {
    authenticate,
    rateLimit,
    proxyMiddleware,
};