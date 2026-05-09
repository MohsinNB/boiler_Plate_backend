import cookieParser from "cookie-parser";
import cors from "cors";
import express, { Request, Response } from "express";
import morgan from "morgan";
import path from "path";
import config from "./config";
import { globalErrorHandler } from "./helpers/globalErrorHandler";
import { notFound } from "./middleware/notFound";
import routes from "./routes/index.api";
import { serverRunningTemplate } from "./tempaletes/serverlive.template";

const app = express();

const allowedOrigins = [
  config.frontendUrl,
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:5173",
  "http://localhost:4173",
].filter(Boolean);

app.use(morgan(config.env === "development" ? "dev" : "short"));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/uploads", express.static(path.join(process.cwd(), "public", "temp")));

app.get("/api/v1/ping", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Server is alive",
    time: new Date(),
  });
});

app.use("/api/v1", routes);
app.get("/", serverRunningTemplate);
app.use(notFound);
app.use(globalErrorHandler);

export default app;
