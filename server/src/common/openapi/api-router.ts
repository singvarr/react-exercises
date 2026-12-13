import { Router, type NextFunction, type Request, type RequestHandler, type Response } from "express";
import type { AnyObjectSchema, InferType } from "yup";
import { validate } from "../middleware/validate";
import { registerOperation, type HttpMethod, type OperationDoc } from "./registry";

type Schema = AnyObjectSchema | undefined;
type Infer<S, Fallback> = S extends AnyObjectSchema ? InferType<S> : Fallback;

export interface RouteDoc<P extends Schema, Q extends Schema, B extends Schema>
  extends Omit<OperationDoc, "params" | "query" | "body"> {
  params?: P;
  query?: Q;
  body?: B;
}

/** Handler whose req.params / req.query / req.body are typed from the yup schemas in the doc. */
export type TypedHandler<P extends Schema, Q extends Schema, B extends Schema> = (
  req: Request<Infer<P, Record<string, string>>, unknown, Infer<B, unknown>, Infer<Q, Record<string, unknown>>>,
  res: Response,
  next: NextFunction,
) => unknown;

/**
 * Thin wrapper over express.Router. Each route takes a doc object (like drf-yasg's
 * @swagger_auto_schema) that is used for BOTH request validation and the OpenAPI spec.
 */
export class ApiRouter {
  readonly router = Router();

  constructor(
    readonly basePath: string,
    private readonly tag: string,
  ) {}

  get<P extends Schema = undefined, Q extends Schema = undefined, B extends Schema = undefined>(
    path: string, doc: RouteDoc<P, Q, B>, handler: TypedHandler<P, Q, B>,
  ) { return this.add("get", path, doc, handler); }

  post<P extends Schema = undefined, Q extends Schema = undefined, B extends Schema = undefined>(
    path: string, doc: RouteDoc<P, Q, B>, handler: TypedHandler<P, Q, B>,
  ) { return this.add("post", path, doc, handler); }

  put<P extends Schema = undefined, Q extends Schema = undefined, B extends Schema = undefined>(
    path: string, doc: RouteDoc<P, Q, B>, handler: TypedHandler<P, Q, B>,
  ) { return this.add("put", path, doc, handler); }

  patch<P extends Schema = undefined, Q extends Schema = undefined, B extends Schema = undefined>(
    path: string, doc: RouteDoc<P, Q, B>, handler: TypedHandler<P, Q, B>,
  ) { return this.add("patch", path, doc, handler); }

  delete<P extends Schema = undefined, Q extends Schema = undefined, B extends Schema = undefined>(
    path: string, doc: RouteDoc<P, Q, B>, handler: TypedHandler<P, Q, B>,
  ) { return this.add("delete", path, doc, handler); }

  private add(method: HttpMethod, path: string, doc: RouteDoc<Schema, Schema, Schema>, handler: unknown) {
    const fullPath = (this.basePath + path).replace(/\/+$/, "") || "/";
    registerOperation(method, fullPath, { ...doc, tags: doc.tags ?? [this.tag] });
    this.router[method](path, validate(doc), handler as RequestHandler);
    return this;
  }
}
