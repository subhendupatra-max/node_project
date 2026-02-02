export const roleResource = (role: any) => ({
  id: role.id,
  name: role.name,
  permissions: role.Permissions?.map((p: any) => ({
    id: p.id,
    action: p.action,
    resource: p.resource,
  })),
});
