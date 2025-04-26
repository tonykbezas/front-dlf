import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import {
  ICatalogFilterDataProps,
  ICatalogValueProps,
  ICatalogValueRepositoryProps,
} from './catalogue-value.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosCatalogValueRepository: ICatalogValueRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/catalogue-values';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ICatalogValueProps[]> {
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
    catalogId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ICatalogValueProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${catalogId}` },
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
  ): Promise<ICatalogValueProps> {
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

  static async findByTypeCode(
    code: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ICatalogValueProps[] | undefined> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/type/${code}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data || [];
    } catch (error) {
      throw error;
    }
  }

  static async findWithPaginationByFilterData(
    { filterData, paginationData }: IFilterPaginationDataProps<ICatalogFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ICatalogValueProps>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        ICatalogFilterDataProps,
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
    catalogValue: ICatalogValueProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: { payload: catalogValue, options: serviceAxiosOptions },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    catalogValue: ICatalogValueProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/${catalogValue.catalogueValueId}` },
        serviceProps: { payload: catalogValue, options: serviceAxiosOptions },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    catalogValueId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${catalogValueId}` },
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
    catalogValueId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/active/${catalogValueId}` },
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
