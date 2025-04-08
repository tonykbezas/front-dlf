import AxiosAdapterService from "@core/axios-adapter/axios-adapter.service";
import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import {
  ILoginPayloadProps,
  ILoginResponseProps,
  IRefreshTokenPayloadProps,
  IRepositoryProps,
  ISingupPayloadProps,
} from "./auth.interface.domain";

export const AxiosAuthRepository: IRepositoryProps = class {
  static readonly _API = "/deleyf/api/v1/auth";

  static async login(
    loginPayload: ILoginPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ILoginResponseProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/login` },
        serviceProps: {
          payload: loginPayload,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async signup(
    signupPayload: ISingupPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<any> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/signup` },
        serviceProps: {
          payload: signupPayload,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async refreshToken(
    refreshTokenPayload: IRefreshTokenPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<any> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/refresh-token` },
        serviceProps: {
          payload: refreshTokenPayload,
          options: serviceAxiosOptions,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  static async logout(
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ILoginResponseProps> {
    try {
      const response = await AxiosAdapterService.postWithQueryParamsAndPayload({
        queryProps: { endpoint: `${this._API}/singout` },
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
