const mongoose = require("mongoose");

// create a schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  age: Number,
  maritalStatus: Boolean,
});

// create a model
const model = mongoose.model("User", userSchema);

module.exports = model;
