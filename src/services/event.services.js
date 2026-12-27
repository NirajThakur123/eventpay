import prisma from "../config/prisma.js";
import { ApiError } from "../utils/ApiError.js";

export const listEvents = async ({ search, location }) => {
  const where = {};
  if (search) where.title = { contains: search, mode: "insensitive" };
  if (location) where.location = { contains: location, mode: "insensitive" };

  const result = await prisma.events.findMany({ where });

  return result;
};

export const findEventById = async (id) => {
  const event = await prisma.events.findUnique({ where: { id } });
  if (!event) throw new ApiError(400, "Event not found");
  return event;
};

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

export const updateEvent = async (id, body) => {
  await findEventById(id);

  const data = {};
  if (body.title !== undefined) data.title = body.title;
  if (body.description !== undefined) data.description = body.description;
  if (body.location !== undefined) data.location = body.location;
  if (body.date !== undefined) data.date = new Date(body.date);
  if (body.type !== undefined) data.type = body.type;
  data.updatedAt = new Date();

  return prisma.events.update({ where: { id }, data });
};

export const deleteEvent = async (id) => {
  await findEventById(id);
  await prisma.events.delete({ where: { id } });
};
