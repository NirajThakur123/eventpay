export const errorHandlerMiddleware = (err, req, res, next) => {
  const message = err.message;
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: "false",
    message: message,
  });
};
