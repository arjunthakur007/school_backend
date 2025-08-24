import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import schoolRouter from "./routes/schoolRoutes.js";

const app = express();

//Middleware configuration
app.use(express.json());

const port = process.env.PORT || 4000;

await connectDB();

app.get("/", (req, res) => res.send("School Server is working"));
app.use("/api/school", schoolRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
