const API_KEY_ROLES = {
    "key-123": ["auth", "DB"],
    "key-456": ["storage", "DB"],
    "key-789": ["auth", "storage", "DB"]
};

const authorize = (requiredRole) => {
    return (req, res, next) => {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({ message: 'Unauthorized: API key is missing.' });
        }

        const userRoles = API_KEY_ROLES[apiKey];

        if (!userRoles) {
            return res.status(403).json({ message: 'Forbidden: Invalid API key.' });
        }

        if (!userRoles.includes(requiredRole)) {
            return res.status(403).json({ message: `Forbidden: Your API key does not grant access to the '${requiredRole}' resource.` });
        }

        next();
    };
};
export default authorize;