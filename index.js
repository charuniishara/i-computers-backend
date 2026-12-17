import express from "express";
import mongoose from "mongoose";
import userRouter from "./routers/userRouter.js";
import authenticateUser from "./middlewares/authenticate.js";
import productRouter from "./routers/productRouter.js";
import dotenv from "dotenv";
dotenv.config();

const mongoUri = process.env.mongo_URI;

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

const app = express();

//Middleware
app.use(express.json());

app.use(authenticateUser);

app.use("/users", userRouter);
app.use("/products", productRouter);

app.listen(5000, () => {
  console.log("Server is running");
});
