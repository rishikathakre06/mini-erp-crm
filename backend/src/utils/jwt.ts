import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";

const SECRET = process.env.JWT_SECRET!;

export const generateToken = (
  id: string,
  email: string,
  role: Role
) => {
  return jwt.sign(
    {
      id,
      email,
      role,
    },
    SECRET,
    {
      expiresIn: "7d",
    }
  );
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};