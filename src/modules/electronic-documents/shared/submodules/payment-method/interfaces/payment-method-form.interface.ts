import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";

export interface IPaymentMethodFormProps {
    index: number,
    paymentMethodType: ICatalogValueProps;
    paymentValue: number;
    timeUnitType?: ICatalogValueProps;
    paymentTerm?: number;
  }
  