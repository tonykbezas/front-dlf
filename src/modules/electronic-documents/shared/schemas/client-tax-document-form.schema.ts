import { z } from 'zod';

export const ClientElectronicDocumentFormSchema = z.object({
  saveNewClient: z.boolean(),
  clientType: z
    .object({}, { required_error: 'El tipo de cliente es obligatorio' })
    .passthrough(),
  identificationType: z
    .object({}, { required_error: 'El tipo de identificación es obligatorio' })
    .passthrough(),
  identification: z.string({ required_error: 'El número de identificación es obligatorio' }),
  fullName: z.string({ required_error: 'El nombre completo es obligatorio' }),
  phoneNumber: z.string({ required_error: 'El número de teléfono es obligatorio' }),
  email: z.string({ required_error: 'El correo electrónico es obligatoria' }),
  address: z.string({ required_error: 'La dirección es obligatoria' }),
});

export type ClientElectronicDocumentFormSchemaProps = z.infer<typeof ClientElectronicDocumentFormSchema>;
