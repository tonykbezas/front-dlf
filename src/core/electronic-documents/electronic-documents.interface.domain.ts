import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from '@interfaces/global.interface';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';

export interface IElectronicDocumentFilterDataProps {
  code?: string;
  typeCode?: string;
  value?: string;
  codePercentage?: string;
  status?: string;
}

export interface IElectronicDocumentProps {
  status: string;
  electronicDocumentId: string;
  electronicDocumentTypeId: string;
  electronicDocumentTypeCode: string;
  clientId: string;
  clientName: string;
  clientDocumentNumber: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  establishmentCode: string;
  establishmentAddress: string;
  emissionPointCode: string;
  secuential: string;
  transmitterId: string;
  transmitterBusinessName: string;
  transmitterRucNumber: string;
  transmitterAddress: string;
  transmitterObligedAccounting: string;
  emissionDate: string;
  taxApplicated: string;
  valueTaxApplicated: string;
  authorizationDate: string | null;
  paymentTypeId: string;
  paymentTypeCode: string;
  environmentTypeId: string;
  emissionPointId: string;
  establishmentId: string;
  environmentTypeCode: string;
  emissionTypeId: string;
  emissionTypeCode: string;
  accessKey: string;
  additionalInformation: string;
  ivaValue: number;
  subtotalWithTax: number;
  totalPromotion: number;
  subtotalZeroPercent: number;
  irpbnrValue: number;
  subtotalNoIvaObject: number;
  subtotalIvaExempt: number;
  subtotalIva: number;
  iceValue: number;
  tipValue: number;
  total: number;
  clientTypeDocumentId: string;
  clientTypeDocumentName: string;
  clientTypeDocumentCode: string;
  electronicDocumentType: ICatalogValueProps;
  paymentType: ICatalogValueProps;
  environmentType: ICatalogValueProps;
  emissionType: ICatalogValueProps;
  clientTypeDocument: ICatalogValueProps;
  electronicDocumentDetail: IElectronicDocumentItemDetailProps[];
}

export interface IElectronicDocumentItemDetailProps {
  status: string;
  electronicDocumentDetailId: string;
  productId: string;
  productName: string;
  productDescription: string;
  taxApplicated: string;
  valueTaxApplicated: string;
  quantity: string; // Representado como string en el objeto original
  discount: number;
  subtotalDiscount: number;
  subtotal: number;
  total: number;
}

export interface IElectronicDocumentPayload {
  // id?: number,
  // name: string;
  // typeCode: string;
  // code: string;
  // value: string;
  // codePercentage: string;

  transmitterId: string;
  electronicDocumentTypeCode: string;
  saveClient?: boolean;
  clientId?: string; // Opcional porque no se envía si saveClient es true
  client?: IClientElectronicDocumentProps; // Opcional porque solo se envía si saveClient es true
  establishmentId: string;
  establishmentCode: string;
  emissionPointId: string;
  emissionPointCode: string;
  emissionDate: string;
  taxApplicated: string;
  valueTaxApplicated: string;
  paymentTypeCode: string;
  additionalInformation?: string;
  ivaValue: number;
  subtotalWithTax: number;
  totalPromotion: number;
  subtotalZeroPercent: number;
  irpbnrValue: number;
  subtotalNoIvaObject: number;
  subtotalIvaExempt: number;
  subtotalIva: number;
  iceValue: number;
  tipValue: number;
  total: number;
  products: IProductDetailElectronicDocumentProps[];
}

export interface IClientElectronicDocumentProps {
  clientTypeCode: string;
  identificationTypeCode: string;
  identityNumber: string;
  name: string;
  email: string;
  mobilePhone: string;
  completeAddress: string;
}

export interface IProductDetailElectronicDocumentProps {
  productId: string;
  productName: string;
  productDescription: string;
  taxApplicated: string;
  valueTaxApplicated: string;
  quantity: number;
  discount: number;
  subtotalDiscount: number;
  subtotal: number;
  total: number;
}

export type IElectronicDocumentsRepositoryProps = {
  findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IElectronicDocumentProps[]>;
  findById(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<IElectronicDocumentProps>;
  findByCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IElectronicDocumentProps>;
  findWithPaginationByFilterData(
    filterPaginationData: IFilterPaginationDataProps<IElectronicDocumentFilterDataProps> | {},
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IElectronicDocumentProps[]>>;
  save(
    electronicDocumentPayload: IElectronicDocumentPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse>;
};
