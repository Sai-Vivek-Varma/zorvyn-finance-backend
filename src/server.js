import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import app from "./app.js";

dotenv.config(); // load .env variables

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB(); //connecting to MongoDB

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
