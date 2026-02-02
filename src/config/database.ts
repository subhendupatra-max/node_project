import { Sequelize } from "sequelize";
import { ENV } from "./env";

const sequelize = new Sequelize(
  ENV.DB_NAME,
  ENV.DB_USER,
  ENV.DB_PASSWORD,
  {
    host: ENV.DB_HOST,
    port: Number(ENV.DB_PORT),
    dialect: "mysql",
    logging: false,
  }
);

export default sequelize;
