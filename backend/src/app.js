import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import boatRoutes from "./routes/boats.routes.js";
// import bookingRoutes from "./routes/booking.routes.js";
import testRoutes from "./routes/test.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/boats", boatRoutes);
// app.use("/api/bookings", bookingRoutes);
app.use("/api/test", testRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

export default app;
