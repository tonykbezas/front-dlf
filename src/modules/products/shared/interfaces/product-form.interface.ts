import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";

export interface IProductFormProps {
  establishment: IEstablishmentProps;
  transmitter: ITransmitterProps;
  productTypeCode: string;
  code: string;
  auxiliaryCode?: string;
  name: string;
  description: string;
  taxCatalogValue: ITaxProps;
  price: number;
  status?: string;
}
