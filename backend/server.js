require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const api = express();

// env variables
const url = process.env.URL;
const port = process.env.PORT;

// mongodb connection
mongoose.connect(url)
  .then(() => {
    console.log("Database Connected");
  })
  .catch((error) => {
    console.log(error);
  });

// middleware
api.use(express.json());

// routes
const userRouter = require("./routes/user");
const blog=require("./routes/blog");

api.use(userRouter);
api.use(blog);

// server
api.listen(port, () => {
  console.log(`Server running on port ${port}`);
});