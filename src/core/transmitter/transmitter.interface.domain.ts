import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';

// export interface ITransmitterProps {
//   status: string;
//   businessName: string;
//   microenterpriseRegime: string;
//   retentionAgent: string;
//   obligedAccounting: string;
//   taxpayer: string;
//   rucNumber: string;
// }

export interface ILocationProps {
  status: string;
  mainStreet: string;
  secondaryStreet: string;
  houseNumber: string;
  completeAddress: string;
}

// export interface ITransmitterProps {
//   status: string;
//   // transmitterId: string;
//   transmitterId: string;
//   locationId: string;
//   code: string;
//   urlWeb: string;
//   transmitter: ITransmitterProps;
//   location: ILocationProps;
// }

export interface ITransmitterFilterDataProps {
  businessName: string;    // Nombre del negocio o empresa
  rucNumber: string;       // Número de RUC (Registro Único de Contribuyentes)
  tradename: string;       // Nombre comercial (si es diferente del nombre de la empresa)
  status: string;
}

export type ITransmitterRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITransmitterProps[]>;
  findById(id?: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITransmitterProps | undefined>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITransmitterProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<ITransmitterFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ITransmitterProps[]>>;
  save(payload: any, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
  patch(id: string, payload: any, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
};


export interface ITransmitterPayload {
  businessName: number;
  tradename: string;
  rucNumber: string;
  retentionAgent: string;
  taxpayer: string;
  obligedAccounting: string;
  logo: string;
  electronicSignature: string;
  keyElectronicSignature: string;
  microenterpriseRegime: string;
}


export interface ILocationProps {
  locationId: string;
  completeAddress: string;
}

export interface IContactProps {
  contactId: string;
  mobilePhone: string;
  conventionalPhone: string | null;
  email: string;
  location: ILocationProps;
}

export interface IPersonProps {
  identityNumber: string;
  firstName: string;
  surname: string;
  fullName: string;
}

export interface ITransmitterProps {
  status: string;
  transmitterId: string;
  businessName: string;
  tradename: string;
  microenterpriseRegime: string;
  retentionAgent: string;
  obligedAccounting: string;
  taxpayer: string;
  electronicSignature: string;
  keyElectronicSignature: string;
  logo: string;
  rucNumber: string;
  contact: IContactProps[];
}