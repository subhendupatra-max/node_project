import app from "./app";
import { ENV } from "./config/env";
import sequelize from "./config/database";

app.listen(ENV.PORT, () => {
  console.log(`Server running on port ${ENV.PORT} in ${ENV.NODE_ENV} mode`);
});

sequelize.authenticate().then(() => 
  console.log("✅ Database connection established successfully.")).catch((err) => 
  console.error("❌ Unable to connect to the database:", err));
