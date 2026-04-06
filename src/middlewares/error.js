export const errorHandler = (err, req, res, next) => {
  const statuscode =
    res.statuscode && res.statuscode !== 200 ? res.statuscode : 500;
  res.status(statuscode);

  res.json({
    message: err.message,
  });
};

export const notFound = (req, res, next) => {
  const err = new Error(`Route not found- ${req.originalUrl}`);
  res.status(404);
  next(err);
};
