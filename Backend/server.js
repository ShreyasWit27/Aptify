const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const sectionRoute = require("./routes/section.routes");
const topicRoute = require("./routes/topic.routes");
const practiceRoute = require("./routes/practice.routes");
const sessionRoutes = require("./routes/session.routes");
const profileRoutes = require("./routes/analytics.routes");
const mockRoutes = require("./routes/mock.routes");
const syllabusProgressRoutes = require("./routes/syllabusProgress.routes");
const { apiLimiter } = require("./middlewares/rateLimit.middleware");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

//to avoid cold start
app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "Aptify Backend API",
    health: "/api/isThere",
  });
});

app.get('/api/isThere', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(express.json());
const allowedOrigins = [
  "http://localhost:5173",
  "https://aptifyy-cyj7tcep9-aptifyy.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use("/api", apiLimiter);

app.use("/api/analytics", profileRoutes);
app.use("/api/review", sessionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/syllabus", sectionRoute);
app.use("/api/syllabus", topicRoute);
app.use("/api/session", practiceRoute);
app.use("/api/mock", mockRoutes);
app.use("/api/syllabus-progress", syllabusProgressRoutes);
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
