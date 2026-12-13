import * as yup from "yup";
import { ApiRouter } from "../common/openapi/api-router";
import { errorResponseSchema } from "../common/openapi/registry";
import { idParamsSchema } from "../common/schemas";
import { bookSchema, createBookSchema, listBooksQuerySchema, updateBookSchema } from "./book.schemas";
import { bookService } from "./book.service";

export const booksRouter = new ApiRouter("/books", "Books");

const notFound = { description: "Book not found", schema: errorResponseSchema };
const isbnConflict = { description: "ISBN already used", schema: errorResponseSchema };

booksRouter.get(
  "/",
  {
    summary: "List books",
    query: listBooksQuerySchema,
    responses: { 200: { description: "Books", schema: yup.array(bookSchema) } },
  },
  async (req, res) => {
    res.json(await bookService.findAll(req.query));
  },
);

booksRouter.get(
  "/:id",
  {
    summary: "Get book by id",
    params: idParamsSchema,
    responses: { 200: { description: "Book", schema: bookSchema }, 404: notFound },
  },
  async (req, res) => {
    res.json(await bookService.findById(req.params.id));
  },
);

booksRouter.post(
  "/",
  {
    summary: "Create book",
    body: createBookSchema,
    responses: { 201: { description: "Created", schema: bookSchema }, 409: isbnConflict },
  },
  async (req, res) => {
    res.status(201).json(await bookService.create(req.body));
  },
);

booksRouter.patch(
  "/:id",
  {
    summary: "Update book",
    params: idParamsSchema,
    body: updateBookSchema,
    responses: { 200: { description: "Updated", schema: bookSchema }, 404: notFound, 409: isbnConflict },
  },
  async (req, res) => {
    res.json(await bookService.update(req.params.id, req.body));
  },
);

booksRouter.delete(
  "/:id",
  {
    summary: "Delete book",
    params: idParamsSchema,
    responses: { 204: { description: "Deleted" }, 404: notFound },
  },
  async (req, res) => {
    await bookService.remove(req.params.id);
    res.status(204).end();
  },
);
