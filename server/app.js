//Configure and export the Express application(Use)
import express from "express";
const app = express();


app.use(express.json());

app.get("/", (req, res) => {
  res.send("ServiceHub API is running successfully!");
});


app.post("/test", (req, res) => {
  console.log(req.body);

  res.status(201).json({
  message: "Data received successfully!",
  receivedData: req.body
});
});

app.get("/test-error", (req, res) => {
  throw new Error("Something went wrong!");
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

export default app;