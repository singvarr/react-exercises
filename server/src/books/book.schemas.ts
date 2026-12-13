import * as yup from "yup";

const fields = {
  title: yup.string().trim().min(1).max(200),
  publishedYear: yup.number().integer().min(0).max(new Date().getFullYear()).nullable(),
  isbn: yup.string().trim().max(20).nullable(),
  authorId: yup.number().integer().positive(),
};

// Requests
export const createBookSchema = yup.object({
  title: fields.title.required(),
  publishedYear: fields.publishedYear,
  isbn: fields.isbn,
  authorId: fields.authorId.required(),
});

export const updateBookSchema = yup.object(fields); // PATCH: everything optional

export const listBooksQuerySchema = yup.object({
  authorId: fields.authorId,
});

// Responses (used for docs only)
export const bookSchema = yup.object({
  id: yup.number().integer().required(),
  title: yup.string().required(),
  publishedYear: yup.number().integer().nullable().defined(),
  isbn: yup.string().nullable().defined(),
  authorId: yup.number().integer().required(),
  author: yup
    .object({
      id: yup.number().integer().required(),
      name: yup.string().required(),
    })
    .required(),
  createdAt: yup.date().required(),
  updatedAt: yup.date().required(),
});

export type CreateBookInput = yup.InferType<typeof createBookSchema>;
export type UpdateBookInput = yup.InferType<typeof updateBookSchema>;
export type ListBooksQuery = yup.InferType<typeof listBooksQuerySchema>;
