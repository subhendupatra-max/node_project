import { Role } from "./role.model";
import { Permission } from "../permission/permission.model";

export const createRole = async (name: string, permissionIds: number[]) => {
  const role = await Role.create({ name });
  await role.setPermissions(permissionIds);
  return role;
};

export const getAllRoles = () => {
  return Role.findAll({ include: Permission });
};
