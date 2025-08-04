import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { ISequentialEmissionPointProps } from '@core/sequential-emission-point/sequential-emission-point.interface.domain';

export interface IEmissionPointProps {
  emissionPointId: string;
  establishmentId: string;
  code: string;
  status?: string;
  establishment?: IEstablishmentProps;
  secuentialEmissionPoint?: ISequentialEmissionPointProps;
}

export interface IEmissionPointFilterDataProps {
  establishmentId?: string;
  code?: string;
  documentTypeCode?: string;
  status?: string;
}

export interface IEmissionPointPayload {
  establishmentId: number;
  code: string;
  emissionPointId?: string;
}

export type IEmissionPointRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEmissionPointProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEmissionPointProps>;
  findByEstablishmentId(
    establishmentId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps[] | undefined>;
  findByEstablishmentIdAndEmissionPointCode(
    establishmentId: string,
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IEmissionPointFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IEmissionPointProps[]>>;
  save(
    emissionpoint: IEmissionPointPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps>;
  patch(
    emissionpoint: IEmissionPointPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse>;
  findAllByUserId(
    userId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEmissionPointProps[] | undefined>;
};
