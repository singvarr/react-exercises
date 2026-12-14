import type { RequestHandler } from "express";
import { ValidationError, type AnyObjectSchema } from "yup";
import { RequestValidationError, type ValidationIssue } from "../errors";

export interface RequestSchemas {
  params?: AnyObjectSchema;
  query?: AnyObjectSchema;
  body?: AnyObjectSchema;
}

const PARTS = ["params", "query", "body"] as const;

/**
 * Validates and casts req.params / req.query / req.body with yup schemas.
 * On success the casted values replace the originals (e.g. "5" -> 5, unknown keys stripped).
 * On failure all issues from all parts are collected into one 400 error.
 */
export function validate(schemas: RequestSchemas): RequestHandler {
  return async (req, _res, next) => {
    const issues: ValidationIssue[] = [];

    for (const part of PARTS) {
      const schema = schemas[part];
      if (!schema) continue;

      try {
        const value = await schema.validate(req[part] ?? {}, { abortEarly: false, stripUnknown: true });
        // req.query is a getter in Express 5, so override it with an own property.
        Object.defineProperty(req, part, { value, writable: true, configurable: true, enumerable: true });
      } catch (err) {
        if (!(err instanceof ValidationError)) throw err;
        const errors = err.inner.length ? err.inner : [err];
        issues.push(...errors.map((e) => ({ in: part, path: e.path || undefined, message: e.message })));
      }
    }

    if (issues.length) throw new RequestValidationError(issues);
    next();
  };
}
