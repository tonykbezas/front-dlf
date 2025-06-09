import { IQueryHookProps, IUseQueryProps } from "@interfaces/global.interface";
import { useMutation } from "@tanstack/react-query";
import { AxiosAuthRepository } from "./auth-repository.service.infrastructure";
import {
  ILoginPayloadProps,
  IRefreshTokenPayloadProps,
  ISignupPayloadProps,
} from "./auth.interface.domain";

export const useMutationLogin = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ILoginPayloadProps>) =>
      AxiosAuthRepository.login(
        queryHookData?.payload!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationSignup = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ISignupPayloadProps>) =>
      AxiosAuthRepository.signup(
        queryHookData?.payload!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationRefreshToken = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IRefreshTokenPayloadProps>) =>
      AxiosAuthRepository.refreshToken(
        queryHookData?.payload!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationLogout = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{}>) =>
      AxiosAuthRepository.logout(queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
