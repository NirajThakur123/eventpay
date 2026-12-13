import {
  getEventByIdService,
  getEventService,
} from "../services/event.services.js";
import { ApiError } from "../utils/ApiError.js";

export const getEvent = (req, res) => {
  const location = req.query.location || "";
  const date = req.query.date || "";
  if (!date) {
    throw new ApiError(404, "date not found");
  }
  if (!location) {
    throw new ApiError(404, "location not found");
  }
  const result = getEventService(location, date);
  if (!result) {
    throw new ApiError(500, "server error");
  }
  res.status(200).json({
    status: "ok",
    data: result,
  });
};

export const getEventById = (req, res) => {
  console.log(req.params);
  const id = parseInt(req.params.id);
  const result = getEventByIdService(id);

  res.status(200).json({
    status: "ok",
    data: result,
  });
};
