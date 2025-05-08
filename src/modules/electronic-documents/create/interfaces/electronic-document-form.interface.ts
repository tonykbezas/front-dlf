import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { IPaymentMethodFormProps } from "../../shared/submodules/payment-method/interfaces/payment-method-form.interface";
import { IAdditionalInformationFormProps } from "@modules/electronic-documents/shared/submodules/additional-information/interfaces/additional-information-form.interface";

export interface IElectronicDocumentFormDataProps {
  electronicDocumentTypeCode: string | undefined;
  currencyCode: string | undefined;
  paymentMethod: IPaymentMethodFormProps[] | undefined;
  transmitterUser: ITransmitterUserProps | undefined;
  establishment: IEstablishmentProps | undefined;
  emissionPoint: IEmissionPointProps | undefined;
  emitionDate: any | undefined;
  searchedClientData?: IClientValueProps | undefined;
  additionalInformation: IAdditionalInformationFormProps[] | undefined;
  clientType: ICatalogValueProps | undefined;
  saveNewClient: boolean;
  email: string | undefined;
  identificationType: ICatalogValueProps | undefined;
  identification: string | undefined;
  fullName: string | undefined;
  phoneNumber: string | undefined;
  address: string | undefined;
}
