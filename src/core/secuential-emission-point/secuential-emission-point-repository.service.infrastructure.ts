import AxiosAdapterService from '@core/axios-adapter/axios-adapter.service';
import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';
import {
  ISecuentialEmissionPointPayloadProps,
  ISecuentialEmissionPointProps,
  ISecuentialEmissionPointRepositoryProps,
} from './secuential-emission-point.interface.domain';

export const AxiosSecuentialEmissionPointRepository: ISecuentialEmissionPointRepositoryProps = class {
  static readonly _API = '/deleyf/api/v1/secuential-emission-points';

  static async findById(
    id: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/${id}` }, //cambiar por la url de
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async findByEmissionPointId(
    emissionPointId?: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps[] | undefined> {
    try {
      if (!emissionPointId) {
        return;
      }

      const response = await AxiosAdapterService.getWithQueryParams({
        queryProps: { endpoint: `${this._API}/emission-point/${emissionPointId}` },
        serviceProps: {
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async save(
    secuentialEmissionPointPayload: ISecuentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}` },
        serviceProps: {
          payload: secuentialEmissionPointPayload,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async patch(
    secuentialEmissionPointPayload: ISecuentialEmissionPointPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps> {
    try {
      const payloadData = { ...secuentialEmissionPointPayload };
      delete payloadData.secuentialEmissionPointId;
      const response = await AxiosAdapterService.patchWithQueryParamsAndPayload({
        queryProps: {
          endpoint: `${this._API}/${secuentialEmissionPointPayload.secuentialEmissionPointId}`,
        },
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
    emissionPointId: string,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ISecuentialEmissionPointProps> {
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
};
