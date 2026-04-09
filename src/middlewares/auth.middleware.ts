import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: { userId: string };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;


    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized: No token provided",
      });
    }


    const token = authHeader.split(" ")[1];

    if (!process.env.JWT_ACCESS_SECRET) {
      return res.status(500).json({
        message: "JWT secret is not configured",
      });
    }


    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    ) as { userId: string };

    req.user = { userId: decoded.userId };

    next();
  } catch (error: any) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};