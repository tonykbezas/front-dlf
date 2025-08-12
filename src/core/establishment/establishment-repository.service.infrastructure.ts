import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import {
  IFilterPaginationDataProps,
  IPaginatedDataProps,
  IPagination,
} from "@interfaces/global.interface";
import {
  IEstablishmentRepositoryProps,
  IEstablishmentProps,
  IEstablishmentFilterDataProps,
  IEstablishmentPayload,
} from "./establishment.interface.domain";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";

export const AxiosEstablishmentRepository: IEstablishmentRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/establishment";

  static async findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps[]> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: this._API },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps | undefined> {
    try {
      if (!id) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${id}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByCode(
    catalogCode: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/code/${catalogCode}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findWithPaginationByFilterData(
    {
      filterData,
      paginationData,
    }: IFilterPaginationDataProps<IEstablishmentFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IEstablishmentProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IEstablishmentFilterDataProps,
        IPagination
      >({
        queryProps: {
          endpoint: `${this._API}/page`,
          queryParams: {
            page: paginationData?.page || 1,
            limit: paginationData?.limit || 10,
          },
        },
        serviceProps: {
          payload: filterData,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async save(
    payload: IEstablishmentPayload,
    serviceAxiosOptions?: IAxiosOptionsProps
  ) {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: payload,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    establishmentId: string,
    establishment: any,
    serviceAxiosOptions?: IAxiosOptionsProps
  ) {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload(
        {
          queryProps: { endpoint: `${this._API}/${establishmentId}` },
          serviceProps: {
            payload: establishment,
            options: serviceAxiosOptions,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    establishmentId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ) {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/delete/${establishmentId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByTransmitterId(
    transmitterId: string | undefined,
    serviceAxiosOptions?: IAxiosOptionsProps
  ) {
    try {
      if (!transmitterId) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/transmitter/${transmitterId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findAllByUserId(
    userId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IEstablishmentProps[] | undefined> {
    try {
      if (!userId) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: this._API },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};
