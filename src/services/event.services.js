import prisma from "../config/prisma.js";

export const listEvents = async ({ search, location }) => {
  const where = {};
  if (search) where.title = { contains: search, mode: "insensitive" };
  if (location) where.location = { contains: location, mode: "insensitive" };

  const result = await prisma.events.findMany({ where });

  return result;
};

export const findEventById = () => {};

export const createEvent = async ({
  title,
  location,
  description,
  date,
  type,
}) => {
  const result = await prisma.events.create({
    data: {
      title,
      location,
      description,
      date: new Date(date),
      type,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });

  return result;
};

export const updateEvent = () => {};

export const deleteEvent = () => {};
