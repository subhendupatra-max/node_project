import { DataTypes, Model } from "sequelize";
import sequelize from "../../../config/database";

export class Permission extends Model {
  public id!: number;
  public action!: string;
  public resource!: string;
}

Permission.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    resource: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  { sequelize, modelName: "Permission", tableName: "permissions" }
);
