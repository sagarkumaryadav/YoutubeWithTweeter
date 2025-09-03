// src/index.js
import dotenv from "dotenv";
import express from "express";
import connectDb from "./db/index.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// middlewares if any:
// app.use(express.json());

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running at port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MONGO db connection failed !!!", err);
    process.exit(1);
  });

// optional: surface server errors
app.on("error", (err) => {
  console.error("App error:", err);
});
