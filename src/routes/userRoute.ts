import dotenv from "dotenv";
import express from "express";
import { userSchema } from "../schemas/userSchema";
import prisma from "../config/database";

// Load environment variables
dotenv.config();

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, name } = req.body;
  const user = await prisma.user.create({
    data: { email, name },
  });
  res.json(user);
});

router.post("/login", async (req, res) => {
  const { email } = req.body;
  const user = await prisma.user.findUnique({
    where: { email },
  });
  res.json(user);
});

router.get("/profile", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: (req as any).user.id },
  });
  res.json(user);
});
router.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

export default router;
