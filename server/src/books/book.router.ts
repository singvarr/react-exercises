import * as yup from "yup";
import { HttpStatus } from "../common/http-status";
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
    responses: { [HttpStatus.OK]: { description: "Books", schema: yup.array(bookSchema) } },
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
    responses: { [HttpStatus.OK]: { description: "Book", schema: bookSchema }, [HttpStatus.NotFound]: notFound },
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
    responses: { [HttpStatus.Created]: { description: "Created", schema: bookSchema }, [HttpStatus.Conflict]: isbnConflict },
  },
  async (req, res) => {
    res.status(HttpStatus.Created).json(await bookService.create(req.body));
  },
);

booksRouter.patch(
  "/:id",
  {
    summary: "Update book",
    params: idParamsSchema,
    body: updateBookSchema,
    responses: { [HttpStatus.OK]: { description: "Updated", schema: bookSchema }, [HttpStatus.NotFound]: notFound, [HttpStatus.Conflict]: isbnConflict },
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
    responses: { [HttpStatus.NoContent]: { description: "Deleted" }, [HttpStatus.NotFound]: notFound },
  },
  async (req, res) => {
    await bookService.remove(req.params.id);
    res.status(HttpStatus.NoContent).end();
  },
);
