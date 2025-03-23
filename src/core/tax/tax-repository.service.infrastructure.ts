import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import { ITaxRepositoryProps, ITaxFilterDataProps, ITaxProps, ITaxPayload } from './tax.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosTaxRepository: ITaxRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/tax';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ITaxProps[]> {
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
    taxId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ITaxProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${taxId}` },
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
  ): Promise<ITaxProps> {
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
    { filterData, paginationData }: IFilterPaginationDataProps<ITaxFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ITaxProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        ITaxFilterDataProps,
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
    tax: ITaxPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: tax,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    tax: ITaxPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/${tax.id}` },
        serviceProps: {
          payload: tax,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    taxId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${taxId}` },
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
    taxId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/active/${taxId}` },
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
