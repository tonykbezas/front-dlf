import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from "@interfaces/global.interface";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import {
  ITransmitterFilterDataProps,
  ITransmitterProps,
  ITransmitterRepositoryProps,
} from "./transmitter.interface.domain";
import { StorageService } from "@core/storage/storage-repository.service.infrastructure";

export const AxiosTransmitterRepository: ITransmitterRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/transmitter";

  static async findAll(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ITransmitterProps[]> {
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
  ): Promise<ITransmitterProps | undefined> {
    try {
      if (!transmitterId) {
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
  ): Promise<ITransmitterProps> {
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
    }: IFilterPaginationDataProps<ITransmitterFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<IPaginatedDataProps<ITransmitterProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        ITransmitterFilterDataProps,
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
  ): Promise<ITransmitterProps[] | undefined> {
    try {
      if (!userId) {
        return;
      }
      
      const userTransmitters =
        (await StorageService.getItem<ITransmitterProps[]>(
          "userTransmitters"
        )) || [];
        
      // const response = await AxiosAdapterService.getWithQueryParams({
      //   queryProps: { endpoint: this._API },
      //   serviceProps: {
      //     options: serviceAxiosOptions,
      //   },
      // });
      // const transmitterIds = userTransmitters.map((item) => item.transmitterId);
      // const transmitterUserDetailByUser = (
      //   response?.data as ITransmitterProps[]
      // )?.filter((item) => transmitterIds.includes(item.transmitterId));

      return userTransmitters;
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
        queryProps: { endpoint: `${this._API}/createTransmitter` },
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
      console.log({ transmitter });
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload(
        {
          queryProps: { endpoint: `${this._API}/updateTransmitter/${transmitterId}` },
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
