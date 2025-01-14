import { ICatalogTypeProps } from '@core/catalog-type/catalogue-type.interface.domain';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export interface IProfileProps {
  status: string;
  profileId: string;
  typeId: string;
  code: string;
  value: string;
  codePercentage: string;
  type: ICatalogTypeProps;
}

export interface IProfileFilterDataProps {
  code?: string;
  typeCode?: string;
  value?: string;
  codePercentage?: string;
  status?: string;
}

export interface IProfilePayload {
  id?: number,
  name: string;
  typeCode: string;
  code: string;
  value: string;
  codePercentage: string;
}

export type IProfileRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProfileProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProfileProps>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProfileProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IProfileFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IProfileProps[]>>;
  save(profile: IProfilePayload, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  patch(
    profile: IProfilePayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
};
