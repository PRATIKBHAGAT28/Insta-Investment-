import "reflect-metadata";
import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source";
import app from "./app";
import logger from "./utils/logger";

dotenv.config();

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Initialize database
    await AppDataSource.initialize();
    logger.info("Database connected successfully");

    // Start server
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
      logger.info(
        `API documentation available at http://localhost:${PORT}/api-docs`,
      );
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
