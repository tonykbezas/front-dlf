import { z } from "zod";
import { IdValidatorAdapter } from "@FacturacionElectronica24/dlf-verifier-identification";


const validateRUC = (rucNumber: string): { isValid: boolean; kind: string | null } => {
  try {
    // Usar la importación estática en lugar de require dinámico
    const validateIdService = new IdValidatorAdapter();
    const validationResult = validateIdService.validate(rucNumber);

    console.log('RUC validation result:', validationResult);

    // Manejar diferentes tipos de respuesta
    if (!validationResult) {
      return { isValid: false, kind: null };
    }

    // Si es un objeto con propiedades isValid y kind
    if (typeof validationResult === 'object' && 'isValid' in validationResult) {
      const isValidRUC = validationResult.isValid && (
        validationResult.kind === 'RUC_NATURAL' ||
        validationResult.kind === 'RUC_PRIVATE' ||
        validationResult.kind === 'RUC_PUBLIC'
      );

      return {
        isValid: isValidRUC,
        kind: validationResult.kind || null
      };
    }

    return { isValid: false, kind: null };
  } catch (error) {
    console.error("Error validating RUC:", error);
    return { isValid: false, kind: null };
  }
};

export const TransmitterFormSchema = z.object({
  businessName: z
    .string({
      required_error: "La razón social es obligatoria",
    })
    .min(1, { message: "La razón social no puede estar vacía" })
    .refine((value) => {
      value.trim().length > 0, {
        message: "Ingrese una razón social válida",
      }
    }
    ),

  tradename: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese un nombre comercial válido",
    }),

  rucNumber: z
    .string({
      required_error: "El número de RUC es obligatorio",
    })
    .min(10, { message: "El RUC debe tener al menos 10 dígitos" })
    .max(13, { message: "El RUC no puede tener más de 13 dígitos" })
    .regex(/^\d+$/, "El RUC debe contener solo números")
    .refine((value: any) => {
      if (!value) return false;

      const validationResult = validateRUC(value);
      return validationResult.isValid === true;
    }, {
      message: "El número de RUC no es válido",
    }),

  retentionAgent: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese un valor válido para agente de retención",
    }),

  // taxpayer: z
  //   .string()
  //   .optional()
  //   .refine((value) => !value || (value && value.trim().length > 0), {
  //     message: "Ingrese un valor válido para contribuyente",
  //   }),

  obligedAccounting: z
    .boolean({
      required_error: "Debe especificar si está obligado a llevar contabilidad",
    }),

  // microenterpriseRegime: z
  //   .boolean({
  //     required_error: "Debe especificar si pertenece al régimen de microempresa",
  //   }),

  typeTransmitterCode: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese un código de tipo de emisor válido",
    }),

  keyElectronicSignature: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese una clave de firma electrónica válida",
    }),

  // electronicSignature: z
  //   .any()
  //   .optional()
  //   .refine((file) => {
  //     if (!file) return true; // Es opcional
  //     if (file instanceof File) {
  //       // Validar que sea un archivo de firma electrónica (.p12, .pfx)
  //       const allowedTypes = ['.p12', '.pfx'];
  //       const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
  //       return allowedTypes.includes(fileExtension);
  //     }
  //     return true;
  //   }, {
  //     message: "El archivo de firma electrónica debe ser de tipo .p12 o .pfx",
  //   }),

  logo: z
    .any()
    .optional()
    .refine((file) => {
      if (!file) return true; // Es opcional
      if (file instanceof File) {
        // Validar que sea una imagen
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
        return allowedTypes.includes(file.type);
      }
      return true;
    }, {
      message: "El logo debe ser una imagen válida (JPEG, PNG, GIF)",
    })
    .refine((file) => {
      if (!file) return true;
      if (file instanceof File) {
        // Validar tamaño máximo (2MB)
        return file.size <= 2 * 1024 * 1024;
      }
      return true;
    }, {
      message: "El logo no puede ser mayor a 2MB",
    }),

  // Campos de contacto
  email: z
    .string({
      required_error: "El email es obligatorio",
    })
    .email("Ingrese un email válido")
    .min(1, { message: "El email es obligatorio" }),

  mobilePhone: z
    .string()
    .optional()
    .refine((value) => !value || /^\d{10}$/.test(value), {
      message: "El celular debe tener 10 dígitos",
    }),

  conventionalPhone: z
    .string()
    .optional()
    .refine((value) => !value || /^\d{7,9}$/.test(value), {
      message: "El teléfono convencional debe tener entre 7 y 9 dígitos",
    }),

  completeAddress: z
    .string()
    .optional()
    .refine((value) => !value || (value && value.trim().length > 0), {
      message: "Ingrese una dirección válida",
    }),
});

export type TransmitterFormSchemaProps = z.infer<typeof TransmitterFormSchema>;