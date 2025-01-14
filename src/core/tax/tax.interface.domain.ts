import { ICatalogTypeProps } from '@core/catalog-type/catalogue-type.interface.domain';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export interface ITaxProps {
  status: string;
  taxId: string;
  typeId: string;
  name: string;
  code: string;
  value: number;
  codePercentage: string;
  type: ICatalogTypeProps;
}

export interface ITaxFilterDataProps {
  code?: string;
  typeCode?: string;
  value?: string;
  codePercentage?: string;
  status?: string;
}

export interface ITaxPayload {
  id?: number,
  name: string;
  typeCode: string;
  code: string;
  value: string;
  codePercentage: string;
}

export type ITaxRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITaxProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITaxProps>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITaxProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<ITaxFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ITaxProps[]>>;
  save(tax: ITaxPayload, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  patch(
    tax: ITaxPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
};
