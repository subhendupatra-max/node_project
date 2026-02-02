import { Op } from "sequelize";
import { User } from "./user.model";
import { IUserCreationAttributes, UserQueryParams } from "./interfaces/user.interface";

export const createUser = async (data: IUserCreationAttributes) => {
  const existing = await User.findOne({ where: { email: data.email } });
  if (existing) throw new Error("Email already exists");

  const user = await User.create(data);
  return user;
};

export const getPaginatedUsers = async (query: UserQueryParams) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const offset = (page - 1) * limit;

  const where: any = {};

  if (query.search) {
    where[Op.or] = [
      { first_name: { [Op.iLike]: `%${query.search}%` } },
      { last_name: { [Op.iLike]: `%${query.search}%` } },
      { email: { [Op.iLike]: `%${query.search}%` } },
      { username: { [Op.iLike]: `%${query.search}%` } },
    ];
  }

  if (query.is_active !== undefined) {
    where.is_active = query.is_active;
  }

  if (query.is_approve !== undefined) {
    where.is_approve = query.is_approve;
  }

  const { rows: users, count: total } = await User.findAndCountAll({
    where,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getUserById = async (id: number) => {
  return await User.findByPk(id);
};

export const updateUser = async (id: number, data: Partial<IUserCreationAttributes>) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");

  await user.update(data);
  return user;
};

export const deleteUser = async (id: number) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");

  await user.destroy();
  return true;
};
