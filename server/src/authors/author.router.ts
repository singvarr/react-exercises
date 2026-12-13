import * as yup from "yup";
import { ApiRouter } from "../common/openapi/api-router";
import { errorResponseSchema } from "../common/openapi/registry";
import { idParamsSchema } from "../common/schemas";
import { bookSchema } from "../books/book.schemas";
import { bookService } from "../books/book.service";
import { authorSchema, createAuthorSchema, updateAuthorSchema } from "./author.schemas";
import { authorService } from "./author.service";

export const authorsRouter = new ApiRouter("/authors", "Authors");

const notFound = { description: "Author not found", schema: errorResponseSchema };

authorsRouter.get(
  "/",
  {
    summary: "List authors",
    responses: { 200: { description: "Authors", schema: yup.array(authorSchema) } },
  },
  async (_req, res) => {
    res.json(await authorService.findAll());
  },
);

authorsRouter.get(
  "/:id",
  {
    summary: "Get author by id",
    params: idParamsSchema,
    responses: { 200: { description: "Author", schema: authorSchema }, 404: notFound },
  },
  async (req, res) => {
    res.json(await authorService.findById(req.params.id));
  },
);

authorsRouter.get(
  "/:id/books",
  {
    summary: "List author's books",
    params: idParamsSchema,
    responses: { 200: { description: "Books of the author", schema: yup.array(bookSchema) }, 404: notFound },
  },
  async (req, res) => {
    res.json(await bookService.findByAuthor(req.params.id));
  },
);

authorsRouter.post(
  "/",
  {
    summary: "Create author",
    body: createAuthorSchema,
    responses: { 201: { description: "Created", schema: authorSchema } },
  },
  async (req, res) => {
    res.status(201).json(await authorService.create(req.body));
  },
);

authorsRouter.patch(
  "/:id",
  {
    summary: "Update author",
    params: idParamsSchema,
    body: updateAuthorSchema,
    responses: { 200: { description: "Updated", schema: authorSchema }, 404: notFound },
  },
  async (req, res) => {
    res.json(await authorService.update(req.params.id, req.body));
  },
);

authorsRouter.delete(
  "/:id",
  {
    summary: "Delete author",
    description: "Fails with 409 if the author still has books.",
    params: idParamsSchema,
    responses: {
      204: { description: "Deleted" },
      404: notFound,
      409: { description: "Author has books", schema: errorResponseSchema },
    },
  },
  async (req, res) => {
    await authorService.remove(req.params.id);
    res.status(204).end();
  },
);
