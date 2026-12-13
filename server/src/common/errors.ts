import { HttpStatus } from "./http-status";

export interface ValidationIssue {
  in: "params" | "query" | "body";
  path?: string;
  message: string;
}

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class BadRequestError extends HttpError {
  constructor(message = "Bad request", details?: unknown) {
    super(HttpStatus.BadRequest, message, details);
  }
}

export class RequestValidationError extends HttpError {
  constructor(readonly issues: ValidationIssue[]) {
    super(HttpStatus.BadRequest, "Validation failed", issues);
  }
}

export class NotFoundError extends HttpError {
  constructor(message = "Not found") {
    super(HttpStatus.NotFound, message);
  }
}

export class ConflictError extends HttpError {
  constructor(message = "Conflict") {
    super(HttpStatus.Conflict, message);
  }
}
