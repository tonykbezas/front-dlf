import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { ITaxProps } from "@core/tax/tax.interface.domain";

export interface IElectronicDocumentDetailItemProps {
  itemCode: string;
  itemAuxiliaryCode?: string;
  itemId: string;
  itemDescription: string;
  itemName: string;
  itemUnitValue: number;
  quantity: number;
  itemPrice: number;
  subtotal: number;
  itemDiscounts: IDiscountProps[];
  discountTotalValue: number;
  subtotalWithDiscount: number;
  ivaTaxCatalog?: ITaxProps;
  ivaTaxValue: number;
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
  ivaTaxValue?: number;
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
  subtotalZeroPercent: number;
  subtotalIVA12: number;
  subtotalIVA15: number;
  subtotalNotSubjectIVA: number;
  subtotalIVAExempt: number;
  totalDiscount: number;
  iva15Value: number;
  iva12Value: number;
  iceValue: number;
  irbpnrValue: number;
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
