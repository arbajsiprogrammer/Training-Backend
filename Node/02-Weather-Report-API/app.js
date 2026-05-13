import express from "express";
// import dotenv from "dotenv";
import dotenv from "dotenv";
dotenv.config();
import weatherRoutes from "./Rotues/weather.route.js";

const app = express();
app.use(express.json());

app.use("/api/v1", weatherRoutes);

app.get("/", (req, res) => {
  res.send("server started");
});

const PORT = process.env.PORT;
console.log(PORT);
app.listen(PORT, () => {
  console.log(`server started on http://localhost:${PORT}`);
});
