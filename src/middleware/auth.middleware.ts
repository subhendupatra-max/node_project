import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../modules/user/user.model";
import { errorResponse } from "../utility/response";

// Define public routes that don't require authentication
const PUBLIC_ROUTES: { method: string; path: RegExp }[] = [
  { method: "POST", path: /^\/api\/auth\/login$/ },
  { method: "POST", path: /^\/api\/auth\/register$/ },
  { method: "GET", path: /^\/health$/ },
];

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const isPublic = PUBLIC_ROUTES.some(
      (route) => route.method === req.method && route.path.test(req.path)
    );

    if (isPublic) return next();

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(res, "Unauthorized: No token provided", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: number };

    const user = await User.findByPk(decoded.id);
    if (!user) {
      return errorResponse(res, "Unauthorized: User not found", 401);
    }

    req.user = user;
    next();
  } catch (error) {
    return errorResponse(res, "Unauthorized: Invalid token", 401);
  }
};
