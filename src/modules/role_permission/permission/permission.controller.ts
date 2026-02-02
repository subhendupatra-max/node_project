import { Request, Response } from "express";
import { createPermission, getAllPermissions } from "./permission.service";
import { successResponse, errorResponse } from "../../../utility/response";

export const createPermissionController = async (req: Request, res: Response) => {
  try {
    const { action, resource } = req.body;
    const permission = await createPermission(action, resource);
    return successResponse(res, permission, "Permission created");
  } catch (err) {
    return errorResponse(res, "Failed to create permission", 500, err);
  }
};

export const getPermissionsController = async (_req: Request, res: Response) => {
  try {
    const permissions = await getAllPermissions();
    return successResponse(res, permissions, "Permissions fetched");
  } catch (err) {
    return errorResponse(res, "Failed to fetch permissions", 500, err);
  }
};
