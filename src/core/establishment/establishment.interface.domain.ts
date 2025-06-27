import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import {
  ILocationProps,
  ITransmitterProps,
} from "@core/transmitter/transmitter.interface.domain";
import {
  IFilterPaginationDataProps,
  IPaginatedDataProps,
} from "@interfaces/global.interface";

export interface IEstablishmentProps {
  status: string;
  establishmentId: string;
  transmitterId: string;
  locationId: string;
  establishmentTypeId: string;
  establishmentType: ICatalogValueProps;
  name: string;
  code: string;
  urlWeb: string;
  transmitter: ITransmitterProps;
  location?: ILocationProps;
}

export interface IEstablishmentFilterDataProps {
  transmitterId?: number;
  code?: string;
  status?: string;
}

export type IEstablishmentRepositoryProps = {
  findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps[]>;
  findById(
    id?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps | undefined>;
  findByCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps>;
  findWithPaginationByFilterData(
    filterPaginationData:
      | IFilterPaginationDataProps<IEstablishmentFilterDataProps>
      | {},
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IEstablishmentProps[]>>;
  save(
    payload: IEstablishmentPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<void>;
  patch(
    id: string,
    payload: any,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<void>;
  delete(id: string, serviceAxiosOptions?: IAxiosOptionsProps): Promise<void>;
  findByTransmitterId(
    transmitterId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps[]>;
  findAllByUserId(
    userId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps[] | undefined>;
};

export interface IEstablishmentPayload {
  transmitterId: number;
  establishmentTypeCode: string;
  code: string;
  name: string;
  mainStreet: string;
  secondaryStreet?: string;
  houseNumber?: string;
  urlWeb?: string;
}
