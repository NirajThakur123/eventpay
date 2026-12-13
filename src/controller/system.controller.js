import { getDateAndTime } from "../services/system.services.js";
import { ApiError } from "../utils/ApiError.js";

export const getHealth = (req, res) => {
  const dateTime = getDateAndTime();
  throw new ApiError(400, "asdfdsa");
  res.status(200).json({
    status: "ok",
    message: `Server is running`,
    date: dateTime,
  });
};

export const getAbout = (req, res) => {
  res.status(200).json({
    status: "ok",
    name: "EventPay",
    description: "This is an event managment application. Thank you!!!",
  });
};
