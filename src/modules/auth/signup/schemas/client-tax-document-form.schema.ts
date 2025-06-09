import { z } from "zod";

export const SignupUserFormSchema = z.object({
  identificationType: z
    .object({}, { required_error: "El tipo de identificación es obligatorio" })
    .passthrough(),
  identificationNumber: z.string({
    required_error: "El número de identificación es obligatorio",
  }),
  name: z
    .string({ required_error: "El nombre es obligatorio" })
    .min(1, { message: "El campo es obligatorio y no puede estar vacío" }),
  email: z
    .string({ required_error: "El correo electrónico es obligatoria" })
    .email({ message: "Ingrese un correo electrónico válido" }),
  password: z
    .string({
      required_error: "El correo electrónico es obligatoria",
    })
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" })
    .max(20, { message: "La contraseña no debe exceder los 20 caracteres" })
    .regex(/[A-Z]/, {
      message: "La contraseña debe incluir al menos una letra mayúscula",
    })
    .regex(/[a-z]/, {
      message: "La contraseña debe incluir al menos una letra minúscula",
    })
    .regex(/\d/, { message: "La contraseña debe incluir al menos un número" })
    .regex(/[@$!%*?&]/, {
      message:
        "La contraseña debe incluir al menos un carácter especial (@, $, !, %, *, ?, &)",
    }),
});

export type SignupUserFormSchemaProps = z.infer<typeof SignupUserFormSchema>;
