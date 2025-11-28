const userModel = require("../model/user.model");

const createUser = async (req, res) => {
  const body = req.body;
  try {
    const newUser = userModel(body);
    const saveduser = await newUser.save();
    return res.json(saveduser);
  } catch (error) {
    console.log("Error happened");
  }
};

const getUser = async (req, res) => {
  try {
    const getUser = await userModel.find();
    return res.json(getUser);
  } catch (error) {}
};

const getSingleUser = async (req, res) => {
  const { id } = req.params;
  try {
    const getSingleUser = await userModel.findById(id);
    return res.json(getSingleUser);
  } catch (error) {}
};

const deleteUser = async (req, res) => {
  const { id } = req.body;
  try {
    const deleteUser = await userModel.findByIdAndDelete(id);
    return res.json(deleteUser);
  } catch (error) {}
};

const updateUser = async (req, res) => {
  const { ...body } = req.body;
  const { id } = req.body;
  try {
    const updateUser = await userModel.findByIdAndUpdate(
      id,
      { ...body },
      { new: true }
    );
    return res.json(updateUser);
  } catch (error) {}
};

module.exports = { createUser, getUser, getSingleUser, deleteUser, updateUser };
