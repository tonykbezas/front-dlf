import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import {
  IFilterPaginationDataProps,
  IHttpResponse,
  IPaginatedDataProps,
  IPagination,
} from '@interfaces/global.interface';
import {
  IEmissionPointRepositoryProps,
  IEmissionPointFilterDataProps,
  IEmissionPointProps,
  IEmissionPointPayload,
} from './emission-point.interface.domain';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export const AxiosEmissionPointRepository: IEmissionPointRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/emission-point';

  static async findAll(serviceAxiosOptions?: IAxiosOptionsProps): Promise<IEmissionPointProps[]> {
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
    emissionPointId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${emissionPointId}` }, //cambiar por la url de
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByEstablishmentId(
    establishmentId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps[] | undefined> {
    try {
      if (!establishmentId) {
        return;
      }

      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/establishment/${establishmentId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByEstablishmentIdAndEmissionPointCode(
    establishmentId: string,
    codeId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/establishment/${establishmentId}/code/${codeId}` },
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
    { filterData, paginationData }: IFilterPaginationDataProps<IEmissionPointFilterDataProps>,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IPaginatedDataProps<IEmissionPointProps[]>> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload<
        IEmissionPointFilterDataProps,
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
    emissionpoint: IEmissionPointPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: emissionpoint,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    emissionpoint: IEmissionPointPayload,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/${emissionpoint.emissionPointId}` },
        serviceProps: {
          payload: emissionpoint,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async delete(
    emissionPointId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.deleteWithQueryParams({
        queryProps: { endpoint: `${this._API}/${emissionPointId}` },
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
    emissionPointId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<IHttpResponse<any>> {
    try {
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/active/${emissionPointId}` },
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
  ): Promise<IEmissionPointProps[] | undefined> {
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
