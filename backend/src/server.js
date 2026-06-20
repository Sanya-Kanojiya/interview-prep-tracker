const express = require("express"); //req. express package
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const problemRoutes = require("./routes/problemRoutes");
const interviewRoutes = require("./routes/interviewRoutes");

dotenv.config();

connectDB();

const app = express();  // create server, save in app variable

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/interviews", interviewRoutes);

app.get("/", (req, res) => {
  res.send("Interview Prep Tracker API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {     //start server
  console.log(`Server running on port ${PORT}`);
});