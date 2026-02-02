import dotenv from "dotenv";
dotenv.config();

export = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: "postgres", // or "mysql", "sqlite", etc.
  },
  test: {
    // test config
  },
  production: {
    // production config
  },
};
