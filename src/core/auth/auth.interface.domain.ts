import { IAxiosOptionsProps } from '@core/axios-adapter/axios.interfaces';

export interface ILoginPayloadProps {
  username: string;
  password: string;
}

export interface ILoginResponseProps {
  accessToken: string;
  expiresIn: number;
  refreshExpiresIn: number;
  refreshToken: string;
  tokenType: string;
  sessionState: string;
  scope: string;
}

export interface ISingupPayloadProps {
  email: string;
  identificationTypeCode: string;
  password: string;
}

export interface IRefreshTokenPayloadProps {
  refreshToken: string;
}

export type IRepositoryProps = {
  login(
    loginPayload: ILoginPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<ILoginResponseProps>;
  signup(
    signupPayload: ISingupPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<any>;
  refreshToken(
    refreshTokenPayload: IRefreshTokenPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<any>;
  logout(
    serviceAxiosOptions?: IAxiosOptionsProps,
  ): Promise<any>;
};
