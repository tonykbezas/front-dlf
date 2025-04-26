import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";

export interface IUserDetailProps {
  status: string;
  userDetailId: string;
  userId: string;
  identityTypeId: string;
  identityNumber: string;
  name: string;
  surname: string;
  fullname: string;
  identityType: ICatalogValueProps;
}

export interface IUserProps {
  status: string;
  userId: string;
  username: string;
  userDetail: IUserDetailProps;
}

export interface IUserFilterDataProps {
  code?: string;
}

export interface IUserPayload {
  id?: string;
  username: string;
  identityTypeId: number;
  identityNumber: string;
  name: string;
  surname: string;
  fullname: string;
}

export type IUserRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IUserProps[]>;
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IUserProps>;
  // findByCode(
  //   code: string,
  //   serviceAxiosOptions?: IAxiosOptionsProps
  // ): Promise<IUserProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IUserFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IUserProps[]>>;
  save(
    userData: IUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
  patch(
    userData: IUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
  delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
  active(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse>;
};
