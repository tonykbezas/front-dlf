import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';

export type ITransmitterUserRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITransmitterUserProps[]>;
  findById(
    id?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ITransmitterUserProps | undefined>;
  findByCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ITransmitterUserProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<ITransmitterUserFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ITransmitterUserProps[]>>;
  findAllByUserId(
    userId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ITransmitterUserProps[] | undefined>;
  save(
    payload: ITransmitterUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<void>>;
  patch(
    id: string,
    payload: ITransmitterUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<void>>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
};

export interface ITransmitterUserPayload {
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

export interface ITransmitterUserProps {
  transmitterUserId: string;
  transmitterId: string;
  userId: string;
  typeUserId: string;
  typeUser: ICatalogValueProps;
  transmitter: ITransmitterProps;
  user: IUserProps;
}

export interface ITransmitterUserFilterDataProps {
  businessName: string;
  rucNumber: string;
  tradename: string;
  status: string;
}


export interface IUserDetailProps {
  identityNumber: string;
  fullname: string;
}

export interface IUserProps {
  userId: string;
  username: string;
  userDetail: IUserDetailProps;
}
