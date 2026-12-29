import { ApiError } from "../utils/ApiError.js";
import prisma from "../config/prisma.js";

export const createUser = async ({ name, email, password }) => {
  if (!name || !email || !password)
    throw new ApiError(400, "Please Send the data");
  const data = {
    name,
    email,
    password,
  };

  const result = await prisma.users.create({
    data: data,
  });

  return result;
};
