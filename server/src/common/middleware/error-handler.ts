import type { ErrorRequestHandler, RequestHandler } from "express";
import { ValidationError } from "yup";
import { HttpError, NotFoundError } from "../errors";

export const notFoundHandler: RequestHandler = (req) => {
  throw new NotFoundError(`Route ${req.method} ${req.path} not found`);
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ message: err.message, ...(err.details !== undefined && { errors: err.details }) });
    return;
  }

  // yup errors thrown outside the validate() middleware (e.g. inside a service)
  if (err instanceof ValidationError) {
    res.status(400).json({ message: "Validation failed", errors: err.errors.map((message) => ({ message })) });
    return;
  }

  // Malformed JSON body from express.json()
  if (err?.type === "entity.parse.failed") {
    res.status(400).json({ message: "Invalid JSON body" });
    return;
  }

  console.error(err);
  res.status(500).json({ message: "Internal server error" });
};
