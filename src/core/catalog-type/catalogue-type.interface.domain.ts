import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';

export interface ICatalogTypeProps {
  catalogueTypeId: string;
  name: string;
  code: string;
  description: string;
  status: string;
}

export interface ICatalogTypeFilterDataProps {
  name?: string;
  code?: string;
  description?: string;
  status?: string;
}

export type ICatalogTypeRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ICatalogTypeProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ICatalogTypeProps>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ICatalogTypeProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<ICatalogTypeFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ICatalogTypeProps>>;
  save(
    payload: ICatalogTypeProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse>;
  patch(
    payload: ICatalogTypeProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
};
