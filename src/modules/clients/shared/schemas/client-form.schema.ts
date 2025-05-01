import { z } from "zod";

export const ClientFormSchema = z.object({
  transmitterId: z
    .string({ required_error: "El emisor es obligatorio" })
    .min(1, { message: "El emisor es obligatorio" }),
  clientTypeCode: z
    .string({ required_error: "El tipo de cliente es obligatorio" })
    .min(1, { message: "El tipo de cliente es obligatorio" }),
  identificationTypeCode: z
    .string({
      required_error: "El tipo de identificación es obligatorio",
    })
    .min(1, {
      message: "El tipo de identificación es obligatorio",
    }),
  identificationNumber: z
    .string({
      required_error: "El número de identificación es obligatorio",
    })
    .min(1, {
      message: "El número de identificación es obligatorio",
    })
    .refine(
      (value) => {
        // Validar Cédula
        const esCedula =
          /^\d{10}$/.test(value) && parseInt(value.substring(0, 2)) <= 24;

        // Validar RUC
        const esRUC =
          /^\d{13}$/.test(value) && parseInt(value.substring(0, 2)) <= 24;

        // Validar Pasaporte
        const esPasaporte = /^[a-zA-Z0-9]+$/.test(value) && value.length >= 6;

        return esCedula || esRUC || esPasaporte;
      },
      {
        message:
          "Número de identificación inválido. Debe ser una cédula, RUC o pasaporte válido.",
      }
    ),
  fullName: z
    .string({
      required_error: "El nombre es obligatorio",
    })
    .regex(
      /^[a-zA-Z\s]{3,}$/,
      "El nombre debe tener al menos 3 caracteres alfanuméricos y sin espacios"
    )
    .refine((value) => value.trim().length > 0, {
      message: "Ingrese un valor válido",
    }),
  email: z
    .string({ required_error: "El correo electrónico es obligatoria" })
    .email({ message: "Ingrese un correo electrónico válido" }),
  mobilePhone: z
    .string({ required_error: "El número de teléfono móvil es obligatoria" })
    .min(1, "El número de teléfono es obligatorio")
    .regex(
      /^09\d{8}$/,
      "El número de teléfono debe comenzar con 09 y contener exactamente 10 dígitos"
    ),

  completeAddress: z
    .string({ required_error: "La dirección es obligatoria" })
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese una dirección validad",
    }),
});

export type ClientFormSchemaProps = z.infer<typeof ClientFormSchema>;
