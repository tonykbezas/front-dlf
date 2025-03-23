import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import { IProfileRepositoryProps, IProfileFilterDataProps, IProfileProps, IProfilePayload } from './profile.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosProfileRepository: IProfileRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/profile';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IProfileProps[]> {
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
    profileId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IProfileProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${profileId}` },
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
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IProfileProps> {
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
    { filterData, paginationData }: IFilterPaginationDataProps<IProfileFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IProfileProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IProfileFilterDataProps,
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
    profile: IProfilePayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: profile,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    profile: IProfilePayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/${profile.id}` },
        serviceProps: {
          payload: profile,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    profileId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${profileId}` },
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
    profileId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/active/${profileId}` },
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
