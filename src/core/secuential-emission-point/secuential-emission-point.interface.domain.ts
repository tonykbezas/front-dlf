import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';

export interface ISecuentialEmissionPointProps {
  status: string;
  secuentialEmissionPointId: string;
  emissionPointId: string;
  electronicDocumentTypeId: string;
  secuential: string;
  electronicDocumentType: ICatalogValueProps;
}

export interface ISecuentialEmissionPointPayloadProps {
  secuentialEmissionPointId?: string;
  emissionPointId: number;
  electronicDocumentTypeCode: string;
  secuential: string;
}

export type ISecuentialEmissionPointRepositoryProps = {
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps>;
  findByEmissionPointId(
    emissionPointId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps[] | undefined>;
  save(
    secuencialEmissionPointPayload: ISecuentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps>;
  patch(
    secuencialEmissionPointPayload: ISecuentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps>;
  delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps>;
};
