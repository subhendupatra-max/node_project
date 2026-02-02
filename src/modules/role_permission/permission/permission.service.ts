import { Permission } from "./permission.model";

export const createPermission = (action: string, resource: string) => {
  return Permission.create({ action, resource });
};

export const getAllPermissions = () => {
  return Permission.findAll();
};
