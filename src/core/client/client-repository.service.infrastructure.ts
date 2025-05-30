//comunicación con backend - aquí se consume las api´s
import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from "@interfaces/global.interface";
import {
  IClientsFilterDataProps,
  IClientPayloadProps,
  IClientRepositoryProps,
  IClientValueProps,
} from "./client-value.interface.domain";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";

export const AxiosClientRepository: IClientRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/client";

  static async findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps[]> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: this._API },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response?.data;
    } catch (error) {
      throw error;
    }
  }

  //Promise, devuelve si o si una respuesta positiva o negativa
  static async findById(
    clientId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps | undefined> {
    try {
      if (!clientId) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${clientId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response?.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByClientTypeCode(
    clientTypeCode: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/type/${clientTypeCode}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response?.data;
    } catch (error) {
      throw error;
    }
  }

  static async findClientByTextSearch(
    clientTextSearch?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps[] | undefined> {
    try {
      if (!clientTextSearch) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/search/${clientTextSearch}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response?.data;
    } catch (error) {
      throw error;
    }
  }
  static async findWithPaginationByFilterData(
    {
      filterData,
      paginationData,
    }: IFilterPaginationDataProps<IClientsFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<IClientValueProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IClientsFilterDataProps,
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
      console.log({ response });
      return response?.data;
    } catch (error) {
      throw error;
    }
  }

  static async save(
    client: IClientPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: client,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    client: IClientPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IClientValueProps> {
    try {
      const payloadData = { ...client };
      delete payloadData.id;
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload(
        {
          queryProps: { endpoint: `${this._API}/${client.id}` },
          serviceProps: {
            payload: payloadData,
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
    clientId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<string>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${clientId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async active(
    clientId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<string>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload(
        {
          queryProps: { endpoint: `${this._API}/active/${clientId}` },
          serviceProps: {
            options: serviceAxiosOptions,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};
