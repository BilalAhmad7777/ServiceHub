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


export default app;