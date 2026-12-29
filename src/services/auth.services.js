import { ApiError } from "../utils/ApiError.js";
import prisma from "../config/prisma.js";
import bcrypt from "bcryptjs";

const userPublicFields = {
  id: true,
  name: true,
  email: true,
  updatedAt: true,
};

export const createUser = async ({ name, email, password }) => {
  if (!name || !email || !password)
    throw new ApiError(400, "Please Send the data");

  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(hashedPassword);
  const data = {
    name,
    email,
    password: hashedPassword,
  };

  const result = await prisma.users.create({
    data: data,
    select: userPublicFields,
  });

  return result;
};
