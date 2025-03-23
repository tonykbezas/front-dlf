import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ILocationProps, ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import {
  IFilterPaginationDataProps,
  IPaginatedDataProps,
} from '@interfaces/global.interface';

// export interface IContactProps {
//   contactId: string;
//   mobilePhone: string;
//   conventionalPhone: string | null;
//   email: string;
//   location: Location;
// }

// export interface ITransmitterProps {
//   status: string;
//   transmitterId: string;
//   businessName: string;
//   tradename: string;
//   microenterpriseRegime: string;
//   retentionAgent: string;
//   obligedAccounting: string;
//   taxpayer: string;
//   electronicSignature: string;
//   keyElectronicSignature: string;
//   logo: string;
//   rucNumber: string;
//   contact: IContactProps[];
// }

// export interface ILocationProps {
//   status: string;
//   locationId: string;
//   mainStreet: string;
//   secondaryStreet: string;
//   houseNumber: string;
//   completeAddress: string;
// }

export interface IEstablishmentProps {
  status: string;
  establishmentId: string;
  transmitterId: string;
  locationId: string;
  code: string;
  urlWeb: string;
  transmitter: ITransmitterProps;
  location: ILocationProps;
  name: string;
}

export interface IEstablishmentFilterDataProps {
  transmitterId?: number;
  code?: string;
  status?: string;
}

export type IEstablishmentRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEstablishmentProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEstablishmentProps>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEstablishmentProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IEstablishmentFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IEstablishmentProps[]>>;
  save(payload: any, serviceAxiosOptions?: IAxiosOptionsProps): Promise<void>;
  patch(id: string, payload: any, serviceAxiosOptions?: IAxiosOptionsProps): Promise<void>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<void>;
  findByTransmitterId(
    transmitterId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEstablishmentProps[]>;
};

export interface IEstablishmentPayload {
  transmitterId: number;
  mainStreet: string;
  secondaryStreet: string;
  houseNumber: string;
  code: string;
  urlWeb: string;
}
