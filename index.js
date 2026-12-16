import express from "express";
import mongoose from "mongoose";
import studentRouter from "./routers/studentRouter.js";
import userRouter from "./routers/userRouter.js";
import authenticateUser from "./middlewares/authenticate.js";
import productRouter from "./routers/productRouter.js";

const mongoUri =
  "mongodb://admin:12345a@ac-zc0wsty-shard-00-00.xo7r6vr.mongodb.net:27017,ac-zc0wsty-shard-00-01.xo7r6vr.mongodb.net:27017,ac-zc0wsty-shard-00-02.xo7r6vr.mongodb.net:27017/?ssl=true&replicaSet=atlas-13h49y-shard-0&authSource=admin";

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

app.use("/students", studentRouter);
app.use("/users", userRouter);
app.use("/products", productRouter);

app.listen(5000, () => {
  console.log("Server is running");
});
