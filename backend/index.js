
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import cookieParser from "cookie-parser";
import applicationRoutes from "./routes/applicationRoutes.js"; // Import application routes
import savedJobsRoutes from "./routes/savedJobRoutes.js"; // Import saved jobs routes
import analyticsRoutes from "./routes/analyticsRoutes.js"; // Import analytics routes
// Load environment variables first


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: [
    // "https://nextrole-jobs.netlify.app",
    "http://localhost:5173"
  ],
  credentials: true
}));


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes);  
app.use("/api/jobs", jobRoutes); 
app.use("/api/applications",applicationRoutes); // Add this line for application routes
app.use("/api/save-jobs",savedJobsRoutes); // Add this line for saved jobs routes
app.use("/api/analytics", analyticsRoutes); // Add this line for analytics routes


// Serve upload folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to DB, then start server
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1);
  });
