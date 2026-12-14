import * as yup from "yup";

const fields = {
  name: yup.string().trim().min(1).max(100),
  bio: yup.string().trim().max(2000).nullable(),
};

// Requests
export const createAuthorSchema = yup.object({
  name: fields.name.required(),
  bio: fields.bio,
});

export const updateAuthorSchema = yup.object(fields); // PATCH: everything optional

// Responses (used for docs only)
export const authorSchema = yup.object({
  id: yup.number().integer().required(),
  name: yup.string().required(),
  bio: yup.string().nullable().defined(),
  createdAt: yup.date().required(),
  updatedAt: yup.date().required(),
});

export type CreateAuthorInput = yup.InferType<typeof createAuthorSchema>;
export type UpdateAuthorInput = yup.InferType<typeof updateAuthorSchema>;
