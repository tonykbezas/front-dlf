import { ITaxProps } from "@core/tax/tax.interface.domain";

export interface IProductFormProps {
  establishmentId: string;
  transmitterId: string;
  productTypeCode: string;
  code: string;
  auxiliaryCode?: string;
  name: string;
  description: string;
  taxCatalogValue: ITaxProps;
  price: number;
  status?: string;
}
