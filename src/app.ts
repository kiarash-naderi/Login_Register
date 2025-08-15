import express from "express";
import authRoutes from "./modules/auth/auth.routes";
import { errorHandler } from "./middleware/error-handler";
import { AppDataSource } from "./config/data_source";

const app = express();
app.use(express.json());
app.use("/", authRoutes);
app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected!");
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
