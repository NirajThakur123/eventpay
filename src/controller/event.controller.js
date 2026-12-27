import * as eventService from "../services/event.services.js";
import { ApiError } from "../utils/ApiError.js";

export const getEvent = async (req, res) => {
  const { search, location } = req.query;
  const result = await eventService.listEvents({ search, location });
  res.status(200).json({
    status: "ok",
    result,
  });
};

export const getEventById = async (req, res) => {
  const { id } = req.params;
  const result = await eventService.findEventById(id);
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

export const updateEvent = async (req, res) => {
  const { title, description, location, date, type } = req.body;
  const { id } = req.params;

  const result = await eventService.updateEvent(id, {
    title,
    description,
    location,
    date,
    type,
  });

  res.status(200).json({
    status: "updated succesfully!!",
    result,
  });
};

export const deleteEvent = async (req, res) => {
  const { id } = req.params;

  const result = await eventService.deleteEvent(id);

  res.status(200).json({
    status: "deleted succesfully!!",
  });
};
