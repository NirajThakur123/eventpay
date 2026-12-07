import express from "express";
import "dotenv/config";

const eventData = [
  {
    id: 1,
    name: "purchase shoes",
    description: "A place where we can purchase shoes",
    date: "2026-12-18",
    location: "Putalisadak",
  },
  {
    id: 2,
    name: "singing event",
    description: "A place where we can listen to song",
    date: "2026-12-19",
    location: "koteshwor",
  },
  {
    id: 3,
    name: "Dance event",
    description: "A place where we can dance",
    date: "2026-12-16",
    location: "koteshwor",
  },
  {
    id: 4,
    name: "Gaming Event",
    description: "A place where we can play games",
    date: "2026-12-15",
    location: "banseshwor",
  },
];

const app = express();

app.get("/api/v1/about", (req, res) => {
  res.status(200).json({
    status: "ok",
    name: "EventPay",
    description: "This is an event managment application. Thank you!!!",
  });
});

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: `Server is running`,
    date: `${new Date().toLocaleDateString()} - ${new Date().toLocaleTimeString()}}`,
  });
});

app.get("/api/v1/events", (req, res) => {
  const location = req.query.location || "";
  const date = req.query.date || "";
  const result = eventData.filter((ev) => ev.location.includes(location));
  res.status(200).json({
    status: "ok",
    data: result,
  });
});

app.get("/api/v1/event/:id", (req, res) => {
  console.log(req.params);
  const id = parseInt(req.params.id);
  const result = eventData.filter((ev) => ev.id === id);

  res.status(200).json({
    status: "ok",
    data: result,
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`App is running on http://localhost:${PORT}`);
});
