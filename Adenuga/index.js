const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./route/user.route");

mongoose
  .connect("mongodb://localhost:27017/user")
  .then(() => console.log("Mongoose connected successfully!"))
  .catch((error) => console.log("Error happened"));

// create backend app
const app = express();
app.use(express.json());
app.use(userRoute);

//listen to a port
app.listen(5000, () => {
  console.log("App is running");
});
