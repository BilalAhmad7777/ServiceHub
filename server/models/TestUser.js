import mongoose from "mongoose";

const testUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  age: {
    type: Number
  }
});

const TestUser = mongoose.model("TestUser", testUserSchema);

export default TestUser;