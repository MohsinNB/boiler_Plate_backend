import chalk from "chalk";
import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import config from "./config";
import { connectDatabase } from "./database/db";

const PORT = config.port;

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(chalk.green(`Server running at http://localhost:${PORT}`));
    });
  })
  .catch((error: unknown) => {
    console.error(chalk.red("Database connection failed!"), error);
    process.exit(1);
  });
