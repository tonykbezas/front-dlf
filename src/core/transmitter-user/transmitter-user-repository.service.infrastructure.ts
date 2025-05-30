import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from "@interfaces/global.interface";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import {
  ITransmitterUserFilterDataProps,
  ITransmitterUserProps,
  ITransmitterUserRepositoryProps,
} from "./transmitter-user.interface.domain";

export const AxiosTransmitterUserRepository: ITransmitterUserRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/transmitter-user";

  static async findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ITransmitterUserProps[]> {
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
    transmitterId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ITransmitterUserProps | undefined> {
    try {
      if (transmitterId) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${transmitterId}` },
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
  ): Promise<ITransmitterUserProps> {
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
    }: IFilterPaginationDataProps<ITransmitterUserFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<ITransmitterUserProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        ITransmitterUserFilterDataProps,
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

  static async findAllByUserId(
    userId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ITransmitterUserProps[] | undefined> {
    try {
      if (!userId) {
        return;
      }
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });

      const transmitterUserDetailByUser = (
        response?.data as ITransmitterUserProps[]
      )?.filter((item) => {
        return item.userId === userId;
      });
      
      return transmitterUserDetailByUser;
    } catch (error) {
      throw error;
    }
  }

  static async save(
    transmitter: any,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: transmitter,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    transmitterId: string,
    transmitter: any,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<void>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload(
        {
          queryProps: { endpoint: `${this._API}/${transmitterId}` },
          serviceProps: {
            payload: transmitter,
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
    transmitterId: string,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${transmitterId}` },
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
