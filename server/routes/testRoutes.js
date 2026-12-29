import express from "express";

const router = express.Router();

router.post("/test", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    message: "Data received successfully!",
    receivedData: req.body
  });
});

router.get("/test-error", (req, res) => {
  throw new Error("Something went wrong!");
});

export default router;