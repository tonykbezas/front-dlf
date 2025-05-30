import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosTransmitterUserRepository } from "./transmitter-user-repository.service.infrastructure";
import {
  ITransmitterUserFilterDataProps,
  ITransmitterUserProps,
} from "./transmitter-user.interface.domain";

export const useQueryGetAllTransmitterUser = (
  queryHookData: IQueryHookProps
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allTransmitterUsers", queryHookData],
    queryFn: () =>
      AxiosTransmitterUserRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindTransmitterUserWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<ITransmitterUserFilterDataProps>
      >
    ) =>
      AxiosTransmitterUserRepository.findWithPaginationByFilterData(
        queryHookData?.payload || {},
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationSaveTransmitterUser = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<any>) =>
      AxiosTransmitterUserRepository.save(
        queryHookData.payload!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindTransmitterUserById = (
  queryHookData: IQueryHookProps<{ id: string }>
): IUseQuery<ITransmitterUserProps> => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "getTransmitterUserById",
      queryHookData,
    ],
    queryFn: () =>
      AxiosTransmitterUserRepository.findById(
        queryHookData.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchTransmitterUser = (
  id: string,
  { onSuccess, onError }: IUseQueryProps
) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<any>) =>
      AxiosTransmitterUserRepository.patch(
        id,
        queryHookData.payload!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteTransmitterUser = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosTransmitterUserRepository.delete(
        queryHookData?.payload?.id!,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindAllTransmitterByUserId = (
  queryHookData: IQueryHookProps<{ userId?: string }>
): IUseQuery<ITransmitterUserProps[]> => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "getTransmitterUserByUserId",
      queryHookData,
    ],
    queryFn: () =>
      AxiosTransmitterUserRepository.findAllByUserId(
        queryHookData.payload!.userId,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationFindAllTransmitterByUserId = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ userId?: string }>) =>
      AxiosTransmitterUserRepository.findAllByUserId(
        queryHookData?.payload?.userId,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
