import * as yup from "yup";

export const idParamsSchema = yup.object({
  id: yup.number().integer().positive().required(),
});
