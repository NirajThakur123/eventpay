import * as eventService from "../services/event.services.js";
import { ApiError } from "../utils/ApiError.js";

export const getEvent = async (req, res) => {
  const { search, location } = req.params;
  const result = await eventService.listEvents({ search, location });
  res.status(200).json({
    status: "ok",
    result,
  });
};

export const createEvent = async (req, res) => {
  const { title, description, location, date, type } = req.body;

  const result = await eventService.createEvent({
    title,
    description,
    location,
    date,
    type,
  });

  res.status(201).json({
    status: "created succesfully!!",
    result,
  });
};
