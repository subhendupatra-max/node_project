import express from "express";
import cookieParser from "cookie-parser";
import routes from "./routes/v1";
import { errorHandler } from "./middleware/errorHandler";
import { corsMiddleware } from "./middleware/corsMiddleware";

const app = express();

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api", routes);

app.use(errorHandler);

export default app;
