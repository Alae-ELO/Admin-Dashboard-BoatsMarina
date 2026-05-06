// services/auth.service.js
import prisma from '../lib/prisma.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import validator from 'validator';

const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

export const login = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  email = validator.normalizeEmail(email);

  const admin = await prisma.admin.findUnique({
    where: { email },
  });

  if (!admin) {
    throw new Error("Invalid credentials");
  }

  const isValidPassword = await bcrypt.compare(password, admin.password);

  if (!isValidPassword) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email },
    JWT_SECRET,
    { expiresIn: "5d" }
  );

  const refreshToken = jwt.sign(
    { id: admin.id },
    REFRESH_SECRET,
    { expiresIn: "5d" }
  );

  return {
    token,
    refreshToken,
    admin: {
      id: admin.id,
      email: admin.email,
    },
  };
};

export const register = async ({ email, password }) => {

  console.log("REGISTRO");
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  email = validator.normalizeEmail(email);

  if (!validator.isEmail(email)) {
    throw new Error("Invalid email");
  }

  if (!validator.isStrongPassword(password, {
    minLength: 8,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })) {
    throw new Error("Password does not meet requirements");
  }

  const existing = await prisma.admin.findUnique({
    where: { email },
  });

  if (existing) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  return {
  id: admin.id,
  email: admin.email,
};
};

export const logout = async () => {
  return { message: "Logout successful" };
};