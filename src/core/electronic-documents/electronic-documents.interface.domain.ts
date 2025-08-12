import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
} from "@interfaces/global.interface";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import { ITaxProps } from "@core/tax/tax.interface.domain";

export interface IElectronicDocumentFilterDataPayloadProps {
  typeCode?: string;
  accessKey?: string;
  startEmissionDate?: string;
  endEmissionDate?: string;
  transmitterId?: string;
  establishmentId?: string;
  emissionPointId?: string;
  status?: string;
}

// export interface IElectronicDocumentProps {
//   status: string;
//   electronicDocumentId: string;
//   electronicDocumentTypeId: string;
//   electronicDocumentTypeCode: string;
//   clientId: string;
//   clientName: string;
//   clientDocumentNumber: string;
//   clientPhone: string;
//   clientEmail: string;
//   clientAddress: string;
//   establishmentCode: string;
//   establishmentAddress: string;
//   emissionPointCode: string;
//   secuential: string;
//   transmitterId: string;
//   transmitterBusinessName: string;
//   transmitterRucNumber: string;
//   transmitterAddress: string;
//   transmitterObligedAccounting: string;
//   emissionDate: string;
//   taxApplicated: string;
//   valueTaxApplicated: string;
//   authorizationDate: string | null;
//   paymentTypeId: string;
//   paymentTypeCode: string;
//   environmentTypeId: string;
//   emissionPointId: string;
//   establishmentId: string;
//   environmentTypeCode: string;
//   emissionTypeId: string;
//   emissionTypeCode: string;
//   accessKey: string;
//   additionalInformation: string;
//   ivaValue: number;
//   subtotalWithTax: number;
//   totalPromotion: number;
//   subtotalZeroPercent: number;
//   irpbnrValue: number;
//   subtotalNoIvaObject: number;
//   subtotalIvaExempt: number;
//   subtotalIva: number;
//   iceValue: number;
//   tipValue: number;
//   total: number;
//   clientTypeDocumentId: string;
//   clientTypeDocumentName: string;
//   clientTypeDocumentCode: string;
//   electronicDocumentType: ICatalogValueProps;
//   paymentType: ICatalogValueProps;
//   environmentType: ICatalogValueProps;
//   emissionType: ICatalogValueProps;
//   clientTypeDocument: ICatalogValueProps;
//   electronicDocumentDetail: IElectronicDocumentItemDetailProps[];
// }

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

// export interface IElectronicDocumentPayload {
// id?: number,
// name: string;
// typeCode: string;
// code: string;
// value: string;
// codePercentage: string;

// transmitterId: string;
// electronicDocumentTypeCode: string;
// saveClient?: boolean;
// clientId?: string; // Opcional porque no se envía si saveClient es true
// client?: IClientElectronicDocumentProps; // Opcional porque solo se envía si saveClient es true
// establishmentId: string;
// establishmentCode: string;
// emissionPointId: string;
// emissionPointCode: string;
// emissionDate: string;
// taxApplicated: string;
// valueTaxApplicated: string;
// paymentTypeCode: string;
// additionalInformation?: string;
// ivaValue: number;
// subtotalWithTax: number;
// totalPromotion: number;
// subtotalZeroPercent: number;
// irpbnrValue: number;
// subtotalNoIvaObject: number;
// subtotalIvaExempt: number;
// subtotalIva: number;
// iceValue: number;
// tipValue: number;
// total: number;
// products: IProductDetailElectronicDocumentProps[];
// }

export interface IPaymentMethodProps {
  paymentMethodType: ICatalogValueProps; //Obligatorio
  total: number; //Obligatorio
  timeUnitType?: ICatalogValueProps; //Opcional
  paymentTerm?: string; //Opcional
}

export interface IPaymentMethodPayloadProps {
  paymentMethodCode: string; //Obligatorio
  total: number; //Obligatorio
  timeUnitCode?: string; //Opcional
  paymentTerm?: string; //Opcional
}

export interface IAdditionalInformationPayloadProps {
  name: string;
  value: string;
}

export interface ITaxDetailsPayloadProps {
  taxDetailTypeCode: string;
  taxTypeCode: string; //Tabla CATALOGUE_VALUE: code: TIM-IVA,  catalogue_type_id: 1 --> code: TIM, name: Tipos de impuestos
  taxCode: string; //Tabla TAXES - code: IVA-15
  taxableBase: number;
  taxValue: number;
  rate: number; // INT
  additionalDiscount?: number;
}

export interface IElectronicDocumentDetailPayload {
  mainCode: string;
  auxiliaryCode?: string;
  description?: string;
  itemCode: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalPriceWithoutTax: number;
  additionalInformation?: IAdditionalInformationPayloadProps[];
  taxDetails: ITaxDetailsPayloadProps[];
}

export interface IClientToSavePayloadProps {
  // este objeto se envia cuando save client es true
  buyerTypeCode: string;
  buyerIdentificationTypeCode: string;
  buyerIdentification: string;
  buyerFullname: string;
  buyerEmail: string;
  buyerMobilePhone: string;
  buyerAddress: string;
}

export interface IElectronicDocumentPayload {
  tributaryInformation: {
    transmitterId: string;
    documentCode: string;
    establishmentId: string;
    emissionPointId: string;
  };
  electronicDocumentInfo: {
    emissionDate: string;
    establishmentId: string;
    transmitterId: string;
    saveClient: Boolean;
    clientId?: string; //este campo no se envia si el campo saveClient se envia en true
    clientToSave?: IClientToSavePayloadProps; // este objeto se envia cuando save client es true
    totalWithoutTaxes: number;
    totalDiscount: number;
    tip: number;
    total: number;
    currencyCode: string;
    ivaRetentionValue: number;
    rentRetentionValue: number;
    totalWithTaxes: ITaxDetailsPayloadProps[];
    payments: IPaymentMethodPayloadProps[];
  };
  detail: IElectronicDocumentDetailPayload[];
  additionalInformation?: IAdditionalInformationPayloadProps[];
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

// export interface IProductDetailElectronicDocumentProps {
//   productId: string;
//   productName: string;
//   productDescription: string;
//   taxApplicated: string;
//   valueTaxApplicated: string;
//   quantity: number;
//   discount: number;
//   subtotalDiscount: number;
//   subtotal: number;
//   total: number;
// }

// export interface IProductDetailElectronicDocumentProps {
//   mainCode: string;
//   auxiliaryCode?: string;
//   description?: string;
//   itemCode: string;
//   quantity: number;
//   unitPrice: number;
//   discount: number;
//   totalPriceWithoutTax: number;
//   additionalInformation?: {
//     name: string;
//     value: string;
//   }[];
//   taxDetails: {
//     taxDetailTypeCode: string;
//     taxTypeCode: string;
//     taxCode: string;
//     taxableBase: number;
//     taxValue: number;
//     rate: number;
//     additionalDiscount: number;
//   }[];
// }

export enum Status {
  Active = '1',
  Inactive = '0',
}

export interface ITributaryInformationProps {
  tributaryInformationId: string;
  electronicDocumentId: string;
  transmitterId?: string;
  environmentValue: number;
  environmentName?: string;
  environmentId?: string;
  environmentCode?: string;
  emissionTypeValue: number;
  emissionTypeName?: string;
  emissionTypeId?: string;
  emissionTypeCode?: string;
  businessName: string;
  tradeName?: string;
  ruc: string;
  accessKey: string;
  documentCode: string;
  documentCodeName?: string;
  documentCodeId?: string;
  documentCodeCode?: string;
  establishmentCode: string;
  establishmentName?: string;
  establishmentId?: string;
  emissionPointCode: string;
  emissionPointId?: string;
  sequential: string;
  mainAddress?: string;
  status?: Status;
}


export interface IAdditionalInformationProps {
  additionalInformationId?: string;
  additionalInformationTypeId?: string;
  additionalInformationType?: ICatalogValueProps;
  value: string;
  name: string;
}


export interface IDetailProps {
  detailId?: string;
  name?: string;
  electronicDocumentId?: string;
  mainCode: string;
  auxiliaryCode?: string;
  description: string;
  itemId?: string;
  itemCode?: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalPriceWithoutTax: number;
  status?: Status;
  taxDetails: ITaxDetailProps[];
  additionalInformation?: IAdditionalInformationProps[];
}


export interface ITaxDetailProps {
  taxDetailId?: string;
  taxDetailTypeId: string;
  code: number;
  taxTypeCode?: string;
  taxTypeId?: string;
  taxTypeName?: string;
  percentageCode: number;
  taxName?: string;
  taxCode?: string;
  taxId?: string;
  taxableBase: number;
  taxValue: number;
  rate?: number;
  additionalDiscount?: number;
  detailId?: string;
  electronicDocumentInformationId?: string;
  tax?: ITaxProps;
  taxType?: ICatalogValueProps;
  taxDetailType?: ICatalogValueProps;
}


export interface IElectronicDocumentInformationProps {
  electronicDocumentInformationId: string;
  electronicDocumentId: string;
  emissionDate: string;
  establishmentAddress?: string;
  establishmentId?: string;
  specialContributor?: string;
  obligedAccounting?: string;
  buyerIdentificationType: string;
  buyerIdentificationTypeId?: string;
  buyerIdentificationTypeCode?: string;
  remissionGuide?: string;
  buyerFullname: string;
  clientId?: string;
  buyerIdentification: string;
  buyerAddress?: string;
  totalWithoutTaxes: number;
  totalDiscount: number;
  tip: number;
  total: number;
  currencyName?: string;
  currencyCode?: string;
  currencyId?: string;
  ivaRetentionValue?: number;
  rentRetentionValue?: number;
  status: Status;
  // electronicDocument?: IElectronicDocument;
  establishment?: IEstablishmentProps;
  buyerIdentificationTypeCatalogue?: ICatalogValueProps;
  client?: IClientValueProps;
  currency?: ICatalogValueProps;
  transmitterId?: string;
  taxDetails: ITaxDetailProps[];
  payments: IPaymentMethodProps[];
}



export interface IElectronicDocumentProps {
  electronicDocumentId: string;
  versionId: string;
  authorizationDate: string;
  status: Status;
  version?: ICatalogValueProps;
  tributaryInformation?: ITributaryInformationProps;
  electronicDocumentInformation: IElectronicDocumentInformationProps;
  detail?: IDetailProps[];
  additionalInformation?: IAdditionalInformationProps[];
}


export interface ISriValidationResponseProps {
  electronicDocumentData?: IElectronicDocumentProps,
  receptionStatus?: string;
  receptionJson?: any;
  receptionXml?: string;
}

export interface IAuthorizationElectronicDocumentProps {
  estado?: string;
  numeroAutorizacion?: string;
  fechaAutorizacion?: string;
  ambiente?: string;
  comprobante?: any;
  mensajes?: any[];
}

export interface ISriAuthorizationResponseProps {
  electronicDocumentData?: IElectronicDocumentProps;
  authorizationStatus: string;
  authorizationXml?: string;
  authorizationJson?: IAuthorizationElectronicDocumentProps;
}

export type IElectronicDocumentsRepositoryProps = {
  findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps[]>;
  findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps>;
  findByCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IElectronicDocumentProps>;
  findWithPaginationByFilterData(
    filterPaginationData:
      | IFilterPaginationDataProps<IElectronicDocumentFilterDataPayloadProps>
      | {},
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IElectronicDocumentProps[]>>;
  save(
    electronicDocumentPayload: IElectronicDocumentPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ISriValidationResponseProps | ISriAuthorizationResponseProps>;
};
