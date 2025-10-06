import type { Request, Response } from "express";

export const getAuthStatus = (req: Request, res: Response) => {
    res.status(200).json({ message: "Success: You have access to the Auth service." });
};
