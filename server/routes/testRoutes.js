import express from "express";

import {
  testController,
  getTestUsers,
  getTestUserById,
  updateTestUser,
  deleteTestUser
} from "../controllers/testController.js";

const router = express.Router();

router.post("/test", testController);

router.get("/users", getTestUsers);

router.get("/user/:id", getTestUserById);

router.put("/user/:id", updateTestUser);

router.delete("/user/:id", deleteTestUser);



router.get("/test-error", (req, res) => {
  throw new Error("Something went wrong!");
});

export default router;