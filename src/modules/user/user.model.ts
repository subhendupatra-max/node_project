import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/database";
import bcrypt from "bcrypt";
import { IUserAttributes, IUserCreationAttributes } from "./interfaces/user.interface";

export class User extends Model<IUserAttributes, IUserCreationAttributes> implements IUserAttributes {
  public id!: number;
  public uuid!: string;
  public unique_id!: string;
  public first_name!: string;
  public last_name!: string;
  public email!: string;
  public username!: string;
  public mobile_number!: string;
  public password!: string;
  public is_active!: boolean;
  public is_approve!: boolean;
  public is_branding!: boolean;
  public verification_code?: string;
  public created_by?: number;
  public registration_step!: number;
  public fcm_token?: string;
  public is_registered!: boolean;
  public is_online!: boolean;
  public last_login_at?: Date;
  public last_logout_at?: Date;
  public mobile_number_verified_at?: Date;
  public level!: number;
  public is_available!: boolean;
  public is_password_updated!: boolean;
  public password_updated_at?: Date;
  public session_id?: string;
  public attempts_left!: number;
  public locked_at?: Date;
  public attempt_at?: Date;
  public is_ticket_accessed!: boolean;
  public is_blocked!: boolean;
  public is_mail_sent!: boolean;

  // Virtual fields
  public get profile_picture(): string {
    return `https://cdn.example.com/profiles/${this.uuid}.jpg`;
  }

  public get full_name(): string {
    return `${this.first_name} ${this.last_name}`;
  }

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
    },
    unique_id: { type: DataTypes.STRING },
    first_name: { type: DataTypes.STRING },
    last_name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique: true },
    username: { type: DataTypes.STRING, unique: true },
    mobile_number: { type: DataTypes.STRING },
    password: { type: DataTypes.STRING },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_approve: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_branding: { type: DataTypes.BOOLEAN, defaultValue: false },
    verification_code: { type: DataTypes.STRING },
    created_by: { type: DataTypes.INTEGER },
    registration_step: { type: DataTypes.INTEGER, defaultValue: 1 },
    fcm_token: { type: DataTypes.STRING },
    is_registered: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_online: { type: DataTypes.BOOLEAN, defaultValue: false },
    last_login_at: { type: DataTypes.DATE },
    last_logout_at: { type: DataTypes.DATE },
    mobile_number_verified_at: { type: DataTypes.DATE },
    level: { type: DataTypes.INTEGER, defaultValue: 1 },
    is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_password_updated: { type: DataTypes.BOOLEAN, defaultValue: false },
    password_updated_at: { type: DataTypes.DATE },
    session_id: { type: DataTypes.STRING },
    attempts_left: { type: DataTypes.INTEGER, defaultValue: 5 },
    locked_at: { type: DataTypes.DATE },
    attempt_at: { type: DataTypes.DATE },
    is_ticket_accessed: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_blocked: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_mail_sent: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
    defaultScope: {
      attributes: { exclude: ["password"] },
    },
    getterMethods: {
      profile_picture() {
        return this.profile_picture;
      },
      full_name() {
        return this.full_name;
      },
    },
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.changed("password")) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
    },
  }
);
