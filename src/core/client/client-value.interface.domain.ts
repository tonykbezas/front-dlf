import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IContactProps } from "@core/transmitter/transmitter.interface.domain";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { string } from "zod";

export interface IClientValueProps {
  //actualizar con los datos de la API
  status: string;
  clientId: string;
  transmitterId: string;
  clientTypeId: string;
  identificationTypeId: string;
  identityNumber: string;
  name: string;
  clientType: ICatalogValueProps;
  identificationType: ICatalogValueProps;
  contact: IContactProps[];
}


export interface IClientsFilterDataProps {
  clientTypeCode: string | undefined;
  identityNumber: string | undefined;
  name: string | undefined;
  status: string | undefined;
}

export interface IClientPayloadProps {
  id?: string;
  transmitterId: number;
  clientTypeCode: string;
  identificationTypeCode: string;
  identityNumber: string;
  name: string;
  email: string;
  mobilePhone: string;
  completeAddress: string;
}

export type IClientRepositoryProps = {
  findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps[]>;
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps | undefined>;
  findClientByTextSearch(
    clientTextSearch?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps[] | undefined>;
  findByClientTypeCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps>;
  findWithPaginationByFilterData(
    filterPaginationData:
      | IFilterPaginationDataProps<IClientsFilterDataProps>
      | {},
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IClientValueProps[]>>;
  save(
    client: IClientPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps>;
  patch(
    client: IClientPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps>;
  delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
  active(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
};
