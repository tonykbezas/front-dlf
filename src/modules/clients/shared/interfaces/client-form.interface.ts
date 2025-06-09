export interface IClientFormProps {
  transmitterId: string;
  clientTypeCode: string;
  identificationTypeCode: string;
  identificationNumber: string;
  fullName: string;
  email: string;
  mobilePhone: string;
  completeAddress: string;
  status?: string | "1" | "0";
}
