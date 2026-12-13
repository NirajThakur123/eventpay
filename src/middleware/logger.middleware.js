import path from "path";
import fs from "fs";

const requestLogFilePath = path.resolve("src/logs/request-log.txt");

export const loggerMiddleware = (req, res, next) => {
  console.log(requestLogFilePath);

  const originalUrl = req.originalUrl;
  const method = req.method;
  const date = new Date().toLocaleDateString();
  const time = new Date().toLocaleTimeString();
  const logData = `[${date}-${time}] ${method} ${originalUrl}\n`;
  fs.appendFile(requestLogFilePath, logData, (err) => {
    if (err) {
      console.log(err);
    }
  });
  next();
};
