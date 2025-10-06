import type { Request, Response, NextFunction, RequestHandler } from 'express';

type Role = 'auth' | 'DB' | 'storage';

const API_KEY_ROLES: Record<string, Role[]> = {
    "key-123": ["auth", "DB"],
    "key-456": ["storage", "DB"],
    "key-789": ["auth", "storage", "DB"]
};

const authorize = (requiredRole: Role): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({ message: 'Unauthorized: API key is missing.' });
        }
        
        if (Array.isArray(apiKey)) {
             return res.status(400).json({ message: 'Bad Request: Multiple API keys are not supported.' });
        } //hhtp header can have multipple valuess as in api key

        const userRoles = API_KEY_ROLES[apiKey];

        if (!userRoles) {
            return res.status(403).json({ message: 'Forbidden: Invalid API key.' });
        }

        if (!userRoles.includes(requiredRole)) {
            return res.status(403).json({ message: `Forbidden: Your API key does not grant access to the '${requiredRole}' resource.` });
        }

        next();
        return;
    };
};

export default authorize;