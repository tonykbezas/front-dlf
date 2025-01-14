import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { IContactProps } from '@core/transmitter/transmitter.interface.domain';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';

export interface IClientValueProps {
  //actualizar con los datos de la API
  status: string;
  clientId: string;
  transmitterId: string;
  clientTypeId: string;
  identificationTypeId: string;
  rucNumber: string;
  name: string;
  transmitter: any; //Actualizar
  clientType: ICatalogValueProps;
  identificationType: ICatalogValueProps;
  identityNumber: string;
  contact: IContactProps[];
}

export interface IClientFilterDataProps {
  //actualizar con los datos de la API
  name: string;
  code: string;
  status: string;
  catalogTypeCode: string;
}

export interface IClientPayload {
  id?: string;
  name: string;
}

export type IClientRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IClientValueProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IClientValueProps>;
  findClientByTextSearch(
    clientTextSearch?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IClientValueProps[] | undefined>;
  findByClientTypeCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IClientValueProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IClientFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IClientValueProps[]>>;
  save(client: IClientPayload, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  patch(client: IClientPayload, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
};
