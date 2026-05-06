import express from "express";
const router = express.Router();
import rateLimit from "express-rate-limit";
import { login , register , logout } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 5, 
  message: {
    error: "Too many login attempts. Try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const registerLimiter = rateLimit({
  windowMs:  60 * 60 * 1000, 
  max: 10, 
  message: {
    error: "Too many registration attempts. Try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
})
// Public routes
router.post("/login",loginLimiter, login);
router.post("/register", registerLimiter, register);
router.post("/logout", logout);
// Protected routes
router.use(authMiddleware);
router.get("/me", (req, res) => res.json(req.admin));

export default router;