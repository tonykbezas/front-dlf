import { z } from "zod";

export const SequentialFormSchema = z.object({
  electronicDocumentTypeCode: z
    .string({
      required_error: "El emisor es obligatorio",
    })
    .min(1, { message: "El campo es obligatorio" }),
  sequential: z
    .string({
      required_error: "El secuencial es obligatorio",
    })
    .regex(
      /^\d{9}$/,
      "El secuencial debe tener exactamente 9 dígitos numéricos"
    )
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
});

export type SequentialFormSchemaProps = z.infer<typeof SequentialFormSchema>;
