import { z } from "zod";

export const EstablishmentFormSchema = z.object({
  transmitterId: z
    .string({ required_error: "El emisor es obligatorio" })
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
  establishmentTypeCode: z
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
  name: z
    .string({
      required_error: "El nombre de establecimiento es obligatorio",
    })
    .min(1, { message: "El campo es obligatorio y no puede estar vacío" })
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
  mainStreet: z
    .string({
      required_error: "La calle principal del establecimiento es obligatorio",
    })
    .min(1, { message: "El campo es obligatorio y no puede estar vacío" })
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
});

export type EstablishmentFormSchemaProps = z.infer<
  typeof EstablishmentFormSchema
>;
