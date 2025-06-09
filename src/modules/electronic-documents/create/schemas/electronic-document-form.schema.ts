import { z } from 'zod';

export const ElectronicDocumentFormSchema = z.object({
  // paymentMethod: z.object({}, { required_error: 'El método de pago es obligatorio' }).passthrough(),
  transmitterUser: z.object({}, { required_error: 'El emisor es obligatorio' }).passthrough(),
  establishment: z
    .object({}, { required_error: 'El establecimiento es obligatorio' })
    .passthrough(),
  emissionPoint: z
    .object({}, { required_error: 'El Punto de emisión es obligatorio' })
    .passthrough(),
  emitionDate: z.date({ required_error: 'La fecha de emisión es obligatoria' }),
  searchedClientData: z
    .object({}, { required_error: 'La información del cliente es obligatoria' })
    .passthrough(),
});

export type ElectronicDocumentFormSchemaProps = z.infer<typeof ElectronicDocumentFormSchema>;

export const ElectronicDocumentWithClientFormSchema = z.object({
  // paymentMethod: z.object({}, { required_error: 'El método de pago es obligatorio' }).passthrough(),
  transmitterUser: z.object({}, { required_error: 'El emisor es obligatorio' }).passthrough(),
  establishment: z
    .object({}, { required_error: 'El establecimiento es obligatorio' })
    .passthrough(),
  emissionPoint: z
    .object({}, { required_error: 'El Punto de emisión es obligatorio' })
    .passthrough(),
  emitionDate: z.date({ required_error: 'La fecha de emisión es obligatoria' }),

  // mewClientData: z
    // .object({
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
    // })
});

export type ElectronicDocumentWithOutFormSchemaProps = z.infer<typeof ElectronicDocumentWithClientFormSchema>;
