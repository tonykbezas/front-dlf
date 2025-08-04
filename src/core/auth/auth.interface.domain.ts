import { IAxiosOptionsProps } from "@core/axios-adapter/axios.interfaces";
import { ITransmitterProps } from "@core/transmitter/transmitter.interface.domain";

export interface ISignupPayloadProps {
  identityTypeId: number;
  identityNumber: string;
  name: string;
  surname?: string;
  fullname: string;
  username: string;
  password: string;
}

export interface ILoginPayloadProps {
  username: string;
  password: string;
}

export interface IUserSessionDataProps {
  fullname: string | null;
  identityNumber: string | null;
  name: string | null;
  status: string | null;
  surname: string | null;
  userId: string | null;
  username: string | null;
}

export interface ISessionDataProps {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  refreshExpiresIn: number;
  user?: IUserSessionDataProps | null;
  transmitters?: ITransmitterProps;
}

export interface IRefreshTokenPayloadProps {
  refreshToken: string;
}

export type IRepositoryProps = {
  login(
    loginPayload: ILoginPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<ISessionDataProps>;
  signup(
    signupPayload: ISignupPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<any>;
  refreshToken(
    refreshTokenPayload: IRefreshTokenPayloadProps,
    serviceAxiosOptions?: IAxiosOptionsProps
  ): Promise<any>;
  logout(serviceAxiosOptions?: IAxiosOptionsProps): Promise<any>;
};
