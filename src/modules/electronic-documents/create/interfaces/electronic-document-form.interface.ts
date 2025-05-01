import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";

export interface IElectronicDocumentFormDataProps {
  paymentMethod: ICatalogValueProps | undefined;
  transmitterUser: ITransmitterUserProps | undefined;
  establishment: IEstablishmentProps | undefined;
  emissionPoint: IEmissionPointProps | undefined;
  emitionDate: any | undefined;
  searchedClientData?: IClientValueProps | undefined;
  additionalInformation: string | undefined;
  clientType: ICatalogValueProps | undefined;
  saveNewClient: boolean;
  email: string | undefined;
  identificationType: ICatalogValueProps | undefined;
  identification: string | undefined;
  fullName: string | undefined;
  phoneNumber: string | undefined;
  address: string | undefined;
}
