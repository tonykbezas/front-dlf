import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { ITaxProps } from '@core/tax/tax.interface.domain';
import {
  IHttpResponse,
  IPaginatedDataProps,
  IFilterPaginationDataProps,
} from '@interfaces/global.interface';

export interface IProductTaxProps {
  status?: string;
  productTaxId: string;
  tax: ITaxProps;
}

export interface IPromotionTypeProps {
  status: string;
  name: string;
  code: string;
  description: string;
}

export interface IProductPromotionProps {
  status: string;
  promotionId: string;
  productPromotionId: string;
  promotion: IPromotionProps;
}

export interface IPromotionProps {
  promotionTypeId: string;
  code: string;
  description: string;
  promotionPercentage: number;
  promotionValue: number | null;
  startDate: string | null;
  endDate: string | null;
  status: string;
  type: IPromotionTypeProps;
}

export interface IDocumentTypeProps {
  name: string;
  code: string;
  status: string;
}

export interface IPersonProps {
  personId: string;
  fullName: string;
  documentTypeId: string;
  identityNumber: string;
  status: string;
  documentType: IDocumentTypeProps;
}

export interface ITransmitterProps {
  businessName: string;
  tradename: string;
  rucNumber: string;
  status: string;
  person: IPersonProps;
}

export interface IProductProps {
  productId: string;
  transmitterId: string;
  status: string;
  typeId: string;
  name: string;
  code: string;
  value: number;
  description: string;
  type: ICatalogValueProps;
  transmitter: ITransmitterProps;
  productTax: IProductTaxProps[];
  productPromotion: IProductPromotionProps[];
  auxiliaryCode: string;
}

interface IPrimaryTax {
  code: string;
  taxTypeCode: string;
}

interface IPromotion {
  code: string;
  promotionTypeCode: string;
}

export interface IProductPayload {
  establishmentId: number;
  transmitterId: number;
  productTypeCode: string;
  name: string;
  code: string;
  auxiliaryCode: string;
  value: number;
  description: string;
  primaryTax: IPrimaryTax;
  promotions: IPromotion[];
}

export interface IProductEditPayload {
  establishmentId?: number;
  transmitterId?: number;
  productTypeCode?: string;
  name?: string;
  code?: string;
  auxiliaryCode?: string;
  value?: number;
  description?: string;
  primaryTax: IPrimaryTax;
}

export interface IProductFilterDataProps {
  productTypeCode?: string;
  status?: string;
  taxCode?: string;
  value?: string;
  name?: string;
  transmitterId?: string;
  description?: string;
  code?: string;
}

export type IProductRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProductProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProductProps>;
  findByCode(code: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProductProps>;
  // findProductsByTextSearch
  findProductsByTextSearch(
    productTextSearch?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IProductProps[] | undefined>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IProductFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IProductProps[]>>;
  save(
    payload: IProductProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<void>>;
  patch(
    id: string,
    payload: Partial<IProductProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<void>>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
  active(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IHttpResponse<void>>;
};
