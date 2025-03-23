import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import {
  ICatalogTypeFilterDataProps,
  ICatalogTypeProps,
  ICatalogTypeRepositoryProps,
} from './catalogue-type.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosCatalogTypeRepository: ICatalogTypeRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/catalogue-types';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<ICatalogTypeProps[]> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: {
          endpoint: this._API,
        },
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
    catalogTypeId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ICatalogTypeProps> {
    const response = await AxiosAdapterService.getWithQueryParams({
      queryProps: {
        endpoint: `${this._API}/${catalogTypeId}`,
      },
      serviceProps: {
        options: serviceAxiosOptions,
      },
    });
    return response.data;
  }

  static async findByCode(
    catalogCode: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ICatalogTypeProps> {
    const response = await AxiosAdapterService.getWithQueryParams({
      queryProps: {
        endpoint: `${this._API}/code/${catalogCode}`,
      },
      serviceProps: {
        options: serviceAxiosOptions,
      },
    });
    return response.data;
  }

  static async findWithPaginationByFilterData(
    { filterData, paginationData }: IFilterPaginationDataProps<ICatalogTypeFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<ICatalogTypeProps>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        ICatalogTypeFilterDataProps,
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
    catalogType: ICatalogTypeProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
      queryProps: { endpoint: `${this._API}` },
      serviceProps: { payload: catalogType, options: serviceAxiosOptions },
    });
    return response.data;
  }

  static async patch(
    catalogType: ICatalogTypeProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
      queryProps: { endpoint: `${this._API}/${catalogType.catalogueTypeId}` },
      serviceProps: { payload: catalogType, options: serviceAxiosOptions },
    });
    return response.data;
  }

  static async delete(
    catalogTypeId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    const response = await AxiosAdapterService.deleteWithQueryParams({
      queryProps: { endpoint: `${this._API}/${catalogTypeId}` },
      serviceProps: {
        options: serviceAxiosOptions,
      },
    });
    return response.data;
  }

  static async active(
    catalogTypeId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse> {
    const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
      queryProps: { endpoint: `${this._API}/active/${catalogTypeId}` },
      serviceProps: {
        options: serviceAxiosOptions,
      },
    });
    return response.data;
  }
};
