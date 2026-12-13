import { eventData } from "../data/events.js";

export const getEventService = (location, date) => {
  const result = eventData.filter((ev) => ev.location.includes(location));
  return result;
};

export const getEventByIdService = (id) => {
  const result = eventData.filter((ev) => ev.id === id);
  return result;
};
