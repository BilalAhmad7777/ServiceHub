import { processTestData } from "../services/testService.js";
import TestUser from "../models/TestUser.js";

export const testController = async (req, res) => {
  try {
    const user = await TestUser.create({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    });

    return res.status(201).json({
      message: "User created successfully!",
      user
    });

  } catch (error) {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(error.errors).map(err => err.message)
    });
  }

  return res.status(500).json({
    message: "Internal server error"
  });
}}


export const getTestUsers = async (req, res) => {
  try {
    const users = await TestUser.find();

    return res.status(200).json({
      message: "Users fetched successfully!",
      users
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


export const getTestUserById = async (req, res) => {
  try {
    const user = await TestUser.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "User fetched successfully!",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


export const updateTestUser = async (req, res) => {
  try {
    const user = await TestUser.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "User updated successfully!",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};



export const deleteTestUser = async (req, res) => {
  try {
    const user = await TestUser.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    return res.status(200).json({
      message: "User deleted successfully!",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};