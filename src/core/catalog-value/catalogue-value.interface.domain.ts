import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ICatalogTypeProps } from "@core/catalog-type/catalogue-type.interface.domain";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from "@interfaces/global.interface";

export interface ICatalogValueProps {
  catalogueValueId?: string;
  catalogueTypeId?: string;
  name: string;
  code: string;
  description: string;
  catalogueType: ICatalogTypeProps;
  value?: string;
  status?: string;
}

export interface ICatalogFilterDataProps {
  name?: string;
  code?: string;
  status?: string;
  catalogueTypeCode?: string;
}

export type ICatalogValueRepositoryProps = {
  findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ICatalogValueProps[]>;
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ICatalogValueProps>;
  findByCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ICatalogValueProps>;
  findByTypeCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ICatalogValueProps[] | undefined>;
  findWithPaginationByFilterData(
    filterPaginationData:
      | IFilterPaginationDataProps<ICatalogFilterDataProps>
      | {},
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<ICatalogValueProps>>;
  save(
    payload: ICatalogValueProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>>;
  patch(
    payload: ICatalogValueProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>>;
  delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>>;
  active(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>>;
};
