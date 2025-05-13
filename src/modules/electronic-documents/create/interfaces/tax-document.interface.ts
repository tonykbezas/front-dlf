import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { IAdditionalInformationFormProps } from "@modules/electronic-documents/shared/submodules/additional-information/interfaces/additional-information-form.interface";

export interface IElectronicDocumentDetailItemProps {
  itemCode: string;
  itemAuxiliaryCode?: string;
  itemId: string;
  itemDescription: string;
  additionalItemDescription?: IAdditionalInformationFormProps[];
  itemName: string;
  itemUnitValue: number;
  quantity: number;
  itemPrice: number;
  subtotal: number;
  itemDiscounts: IDiscountProps[];
  discountTotalValue: number;
  subtotalWithDiscount: number;
  taxValues: ITaxValueProps[];
  totalTaxValue: number;
  // ivaTaxCatalog?: ITaxProps;
  // ivaTaxValue: number;
  subtotalWithDiscountAndIVA: number;
  iceCatalog?: ITaxProps;
  irbpnrCatalog?: ITaxProps;
  itemEditData?: IItemEditDataProps;
}

export interface IItemEditDataProps {
  quantity?: number;
  subtotal?: number;
  discountTotalValue?: number;
  subtotalWithDiscount?: number;
  totalTaxValue?: number;
  subtotalWithDiscountAndIVA?: number;
}

export interface IAmmountData {
  isTipValue?: boolean;
  description: string;
  value: number;
  type: "money" | "percentage";
  prefixSimbol?: string;
  suffixSimbol?: string;
}

export interface ITotalDetailsProps {
  subtotal: number;
  // subtotalZeroPercent: number;
  // subtotalIVA12: number;
  // subtotalIVA15: number;
  // subtotalNotSubjectIVA: number;
  // subtotalIVAExempt: number;
  subtotalTaxes: any[];
  totalDiscount: number;
  // iva15Value: number;
  // iva12Value: number;
  // iceValue: number;
  // irbpnrValue: number;
  tipValue: number;
  total: number;
}

export interface IDiscountProps {
  productPromotionId: string;
  promotionCode: string;
  promotionDescription: string;
  promotionPercentage?: number | null;
  promotionValue?: number | null;
  promotionType?: ICatalogValueProps | null;
}

export interface ITaxValueProps {
  taxDetailTypeCode: string;
  taxTypeCode: string;
  taxCode: string;
  taxableBase: number;
  taxValue: number;
  rate: number;
  additionalDiscount?: number;
}
