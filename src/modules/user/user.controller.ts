import { Request, Response } from "express";
import {
  createUser,
  getPaginatedUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "./user.service";
import {
  successResponse,
  errorResponse,
} from "../../utility/response";

export const createUserController = async (req: Request, res: Response) => {
  try {
    const user = await createUser(req.body);
    return successResponse(res, user, "User created successfully", 201);
  } catch (error: any) {
    return errorResponse(res, error.message, 400);
  }
};

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const { page, limit, search, is_active, is_approve } = req.query;

    const result = await getPaginatedUsers({
      page: Number(page),
      limit: Number(limit),
      search: search?.toString(),
      is_active: is_active !== undefined ? is_active === "true" : undefined,
      is_approve: is_approve !== undefined ? is_approve === "true" : undefined,
    });

    return successResponse(res, result, "Users fetched successfully");
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const getUserController = async (req: Request, res: Response) => {
  try {
    const user = await getUserById(Number(req.params.id));
    if (!user) return errorResponse(res, "User not found", 404);
    return successResponse(res, user, "User fetched successfully");
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const updateUserController = async (req: Request, res: Response) => {
  try {
    const user = await updateUser(Number(req.params.id), req.body);
    return successResponse(res, user, "User updated successfully");
  } catch (error: any) {
    return errorResponse(res, error.message, 400);
  }
};

export const deleteUserController = async (req: Request, res: Response) => {
  try {
    await deleteUser(Number(req.params.id));
    return successResponse(res, null, "User deleted successfully");
  } catch (error: any) {
    return errorResponse(res, error.message, 400);
  }
};
