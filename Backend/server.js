const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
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

app.set("trust proxy", 1);

app.use(express.json());
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "https://aptifyy.vercel.app",
  "https://aptifyy-cyj7tcep9-aptifyy.vercel.app",
  ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
  ...(process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(",").map((o) => o.trim()).filter(Boolean)
    : []),
];

const isAllowedOrigin = (origin) => {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  return /^https:\/\/aptifyy(-[a-z0-9]+)*\.vercel\.app$/.test(origin);
};

app.use(cors({
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }
    return callback(new Error("CORS origin not allowed"));
  },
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

async function startServer() {
  const mongoUri = process.env.MONGO_URI?.trim();
  if (!mongoUri) {
    console.error("MONGO_URI is missing. Set it in Backend/.env before starting the server.");
    process.exit(1);
  }

  try {
    const parsedUri = new URL(mongoUri);
    if (!["mongodb:", "mongodb+srv:"].includes(parsedUri.protocol) || !parsedUri.hostname) {
      throw new Error("Invalid MongoDB URI format");
    }
  } catch {
    console.error("MONGO_URI is not a valid MongoDB connection URI.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB Connected");
  } catch (error) {
    const serverErrors = error.reason?.servers;
    const connectionCode =
      serverErrors instanceof Map
        ? Array.from(serverErrors.values())
            .map((server) => server.error?.cause?.code || server.error?.code)
            .find(Boolean)
        : undefined;
    console.error("MongoDB ERROR NAME:", error.name);
    console.error("MONGO ERROR MESSAGE:", error.message);
    console.error("MONGO ERROR CODE:", error.code);
    console.error("MONGO ERROR CAUSE:", error.cause?.message);
    console.error("MONGO CONNECTION CODE:", connectionCode);
    process.exit(1);
  }

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startServer();
