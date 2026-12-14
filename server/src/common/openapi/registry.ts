import { convertSchema } from "@sodaru/yup-to-json-schema";
import * as yup from "yup";
import { HttpStatus } from "../http-status";

export type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

export interface ResponseDoc {
  description: string;
  schema?: yup.Schema;
}

export interface OperationDoc {
  summary: string;
  description?: string;
  tags?: string[];
  params?: yup.AnyObjectSchema;
  query?: yup.AnyObjectSchema;
  body?: yup.AnyObjectSchema;
  responses: Partial<Record<HttpStatus, ResponseDoc>>;
}

export const errorResponseSchema = yup.object({
  message: yup.string().required(),
  errors: yup.array(
    yup.object({
      in: yup.string(),
      path: yup.string(),
      message: yup.string().required(),
    }),
  ),
});

const operations: { method: HttpMethod; path: string; doc: OperationDoc }[] = [];

export function registerOperation(method: HttpMethod, path: string, doc: OperationDoc) {
  operations.push({ method, path, doc });
}

type JsonSchema = Record<string, unknown>;

/** yup -> JSON Schema, minus yup's noisy `default: {}` on objects. */
function toJsonSchema(schema: yup.Schema): JsonSchema {
  const strip = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(strip);
    if (node && typeof node === "object") {
      return Object.fromEntries(
        Object.entries(node)
          .filter(([key]) => key !== "default")
          .map(([key, value]) => [key, strip(value)]),
      );
    }
    return node;
  };
  return strip(convertSchema(schema as never)) as JsonSchema;
}

function toParameters(schema: yup.AnyObjectSchema | undefined, location: "path" | "query") {
  if (!schema) return [];
  const json = toJsonSchema(schema) as { properties?: Record<string, JsonSchema>; required?: string[] };
  return Object.entries(json.properties ?? {}).map(([name, propSchema]) => ({
    name,
    in: location,
    required: location === "path" || (json.required ?? []).includes(name),
    schema: propSchema,
  }));
}

const jsonContent = (schema: yup.Schema) => ({ "application/json": { schema: toJsonSchema(schema) } });

/** Express "/books/:id" -> OpenAPI "/books/{id}" */
const toOpenApiPath = (path: string) => path.replace(/:(\w+)/g, "{$1}");

export function buildOpenApiDocument(info: { title: string; version: string; description?: string }) {
  const paths: Record<string, Record<string, unknown>> = {};

  for (const { method, path, doc } of operations) {
    const responses = { ...doc.responses };
    if ((doc.params || doc.query || doc.body) && !responses[HttpStatus.BadRequest]) {
      responses[HttpStatus.BadRequest] = { description: "Validation failed", schema: errorResponseSchema };
    }

    const parameters = [...toParameters(doc.params, "path"), ...toParameters(doc.query, "query")];

    (paths[toOpenApiPath(path)] ??= {})[method] = {
      tags: doc.tags,
      summary: doc.summary,
      description: doc.description,
      ...(parameters.length && { parameters }),
      ...(doc.body && { requestBody: { required: true, content: jsonContent(doc.body) } }),
      responses: Object.fromEntries(
        Object.entries(responses).map(([status, r]) => [
          status,
          { description: r.description, ...(r.schema && { content: jsonContent(r.schema) }) },
        ]),
      ),
    };
  }

  return { openapi: "3.1.0", info, paths };
}
