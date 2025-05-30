import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';

export interface ISequentialEmissionPointProps {
  status: string;
  secuentialEmissionPointId: string;
  emissionPointId: string;
  electronicDocumentTypeId: string;
  secuential: string;
  electronicDocumentType: ICatalogValueProps;
}

export interface ISequentialEmissionPointPayloadProps {
  secuentialEmissionPointId?: string;
  emissionPointId: number;
  electronicDocumentTypeCode: string;
  secuential: string;
}

export type ISequentialEmissionPointRepositoryProps = {
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISequentialEmissionPointProps>;
  findByEmissionPointId(
    emissionPointId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISequentialEmissionPointProps[] | undefined>;
  save(
    sequentialEmissionPointPayload: ISequentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISequentialEmissionPointProps>;
  patch(
    sequentialEmissionPointPayload: ISequentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISequentialEmissionPointProps>;
  delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISequentialEmissionPointProps>;
};
