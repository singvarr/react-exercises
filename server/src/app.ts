import express from "express";
import swaggerUi from "swagger-ui-express";
import { authorsRouter } from "./authors/author.router";
import { booksRouter } from "./books/book.router";
import { errorHandler, notFoundHandler } from "./common/middleware/error-handler";
import { buildOpenApiDocument } from "./common/openapi/registry";

export function createApp() {
  const app = express();
  app.use(express.json());

  for (const feature of [authorsRouter, booksRouter]) {
    app.use(feature.basePath, feature.router);
  }

  // Built after routers are registered, so it sees every route.
  const openApiDocument = buildOpenApiDocument({ title: "Books API", version: "1.0.0" });
  app.get("/docs.json", (_req, res) => res.json(openApiDocument));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
