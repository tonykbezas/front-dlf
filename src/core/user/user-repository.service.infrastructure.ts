import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import { IUserRepositoryProps, IUserFilterDataProps, IUserProps, IUserPayload } from './user.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosUserRepository: IUserRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/user';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IUserProps[]> {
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
    userId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IUserProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${userId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // static async findByCode(
  //   catalogCode: string,
  //   serviceAxiosOptions?: IAxiosOptionsProps,
  // ): Promise<IUserProps> {
  //   try {
  //     const response = await AxiosAdapterService.getWithQueryParams({
  //       queryProps: { endpoint: `${this._API}/code/${catalogCode}` },
  //       serviceProps: {
  //         options: serviceAxiosOptions,
  //       },
  //     });
  //     return response.data;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  static async findWithPaginationByFilterData(
    { filterData, paginationData }: IFilterPaginationDataProps<IUserFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IUserProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IUserFilterDataProps,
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
    userData: IUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: userData,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    userData: IUserPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const payloadData = { ...userData };
      delete payloadData.id;
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/${userData.id}` },
        serviceProps: {
          payload: payloadData,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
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

  static async active(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/active/${id}` },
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
