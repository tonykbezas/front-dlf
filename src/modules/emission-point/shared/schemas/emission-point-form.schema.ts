import { z } from "zod";

export const EmissionPointFormSchema = z.object({
  transmitterId: z
    .string({ required_error: "El emisor es obligatorio" })
    .min(1, { message: "El campo es obligatorio y no puede estar vacío" }),
  establishmentId: z
    .string({
      required_error: "El tipo de establecimiento es obligatorio",
    })
    .min(1, { message: "El campo es obligatorio y no puede estar vacío" })
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
  code: z
    .string({
      required_error: "El código del establecimiento es obligatorio",
    })
    .regex(/^\d{3}$/, "El código debe tener exactamente 3 dígitos numéricos")
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
});

export type EmissionPointFormSchemaProps = z.infer<
  typeof EmissionPointFormSchema
>;
