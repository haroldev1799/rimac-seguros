import { number, object, type TypeOf } from 'zod';

export const createQuoteValidationSchema = object({
  nroDoc: number(),
  phone: number().min(
    9,
    'Número de cuenta debe tener mínimo 9 caracteres'
  ).max(
    9,
    'Número de cuenta debe tener mínimo 9 caracteres'
  ),
});

export type TCreateQuoteForm= TypeOf<typeof createQuoteValidationSchema>;
