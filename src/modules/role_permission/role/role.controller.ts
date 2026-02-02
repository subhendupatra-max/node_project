import { Request, Response } from "express";
import { createRole, getAllRoles } from "./role.service";
import { successResponse, errorResponse } from "../../../utility/response";

export const createRoleController = async (req: Request, res: Response) => {
  try {
    const { name, permissionIds } = req.body;
    const role = await createRole(name, permissionIds);
    return successResponse(res, role, "Role created");
  } catch (err) {
    return errorResponse(res, "Failed to create role", 500, err);
  }
};

export const getRolesController = async (_req: Request, res: Response) => {
  try {
    const roles = await getAllRoles();
    return successResponse(res, roles, "Roles fetched");
  } catch (err) {
    return errorResponse(res, "Failed to fetch roles", 500, err);
  }
};
