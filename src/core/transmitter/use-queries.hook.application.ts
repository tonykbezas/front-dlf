import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosTransmitterRepository } from "./transmitter-repository.service.infrastructure";
import {
  ITransmitterFilterDataProps,
  ITransmitterProps,
} from "./transmitter.interface.domain";

export const useQueryGetAllTransmitter = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allTransmitters", queryHookData],
    queryFn: () =>
      AxiosTransmitterRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
    initialData: [],
  });
};


export const useMutationFindTransmitterWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<ITransmitterFilterDataProps>
      >
    ) =>
      AxiosTransmitterRepository.findWithPaginationByFilterData(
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

export const useMutationSaveTransmitter = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<any>) =>
      AxiosTransmitterRepository.save(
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

export const useQueryFindTransmitterById = (
  queryHookData: IQueryHookProps<{ id: string }>
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "getTransmitterById", queryHookData],
    queryFn: () =>
      AxiosTransmitterRepository.findById(
        queryHookData.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchTransmitter = (
  id: string,
  { onSuccess, onError }: IUseQueryProps
) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<any>) =>
      AxiosTransmitterRepository.patch(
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

export const useMutationDeleteTransmitter = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosTransmitterRepository.delete(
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

export const useMutationFindTransmitterById = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ transmitterId: string }>) =>
      AxiosTransmitterRepository.findById(
        queryHookData?.payload?.transmitterId,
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
) => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "getAllTransmittersByUserId",
      queryHookData,
    ],
    queryFn: () =>
      AxiosTransmitterRepository.findAllByUserId(
        queryHookData.payload!.userId,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
    initialData: [],
  });
};
