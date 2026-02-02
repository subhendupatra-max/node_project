import dotenv from "dotenv";

const envFile = `.env.${process.env.NODE_ENV || "local"}`;
dotenv.config({ path: envFile });

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || "local",
  DB_HOST: process.env.DB_HOST!,
  DB_USER: process.env.DB_USER!,
  DB_PASSWORD: process.env.DB_PASSWORD!,
  DB_NAME: process.env.DB_NAME!,
  DB_PORT: Number(process.env.DB_PORT || 3306),
  PORT: Number(process.env.PORT || 5000),
  JWT_SECRET: process.env.JWT_SECRET!,
  REFRESH_SECRET: process.env.REFRESH_SECRET!,
};
