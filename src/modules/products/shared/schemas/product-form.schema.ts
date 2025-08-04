import { z } from "zod";

export const ProductFormSchema = z.object({
  transmitterId: z
    .string({ required_error: "El emisor es obligatorio" })
    .min(1, { message: "El emisor es obligatorio" }),
  establishmentId: z
    .string({
      required_error: "El establecimiento es obligatorio",
    })
    .min(1, {
      message: "El establecimiento es obligatorio",
    }),
  productTypeCode: z
    .string({
      required_error: "El tipo de producto es obligatorio",
    })
    .min(1, {
      message: "El tipo de producto es obligatorio",
    }),
  code: z
    .string({
      required_error: "El código es obligatorio",
    })
    .regex(
      /^[^\s]{3,}$/,
      "El código debe tener al menos 3 caracteres alfanuméricos y sin espacios"
    )
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
  auxiliaryCode: z
    .string({
      required_error: "El código auxiliar es obligatorio",
    })
    // .optional()
    .refine((value) => !value || /^[^\s]{3,}$/.test(value), {
      message:
        "El código auxiliar debe tener al menos 3 caracteres alfanuméricos y sin espacios",
    }),
  name: z
    .string({
      required_error: "El nombre  es obligatorio",
    })
    .min(1, { message: "El nombre es obligatorio y no puede estar vacío" })
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un nombre válido",
    }),
  description: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese una descripción válido",
    }),
  taxCatalogValue: z
    .object({}, { required_error: "El impuesto es obligatorio" })
    .passthrough(),
  price: z
    .number()
    .positive("El precio debe ser un valor válido")
    .refine((value) => Number.isFinite(value), {
      message: "El precio debe ser un valor válido",
    }),
});

export type ProductFormSchemaProps = z.infer<typeof ProductFormSchema>;
