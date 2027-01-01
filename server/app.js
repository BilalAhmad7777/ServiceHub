//Configure and export the Express application(Use)
import express from "express";
import testRoutes from "./routes/testRoutes.js";
const app = express();


app.use(express.json());
app.use("/api", testRoutes);

app.get("/", (req, res) => {
  res.send("ServiceHub API is running successfully!");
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
    message: "Internal server errorrrrr"
  });
});

export default app;