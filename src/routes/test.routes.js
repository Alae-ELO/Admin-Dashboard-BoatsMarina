import express from "express";
import prisma from "../lib/prisma.js";

const router = express.Router();

router.get("/",async (req, res) => {
  const countofadmins = await prisma.admin.count();
    res.json({ status: "ok", uptime: countofadmins, timestamp: new Date().toISOString() });
});

export default router;