// src/db/index.js
import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.DB_NAME, // or bake DB into URI and remove this
    });
    console.log(`MongoDB connected !! DB HOST: ${conn.connection.host}`);
  } catch (err) {
    console.error("Mongo connection error:", err.message);
    throw err; // let index.js catch it
  }
};

export default connectDb;
