import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosClientRepository } from "./client-repository.service.infrastructure";
import {
  IClientsFilterDataProps,
  IClientPayloadProps,
  IClientValueProps,
} from "./client-value.interface.domain";

export const useQueryGetAllClients = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allClients", queryHookData],
    queryFn: () => AxiosClientRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindClientsWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<IClientsFilterDataProps>
      >
    ) =>
      AxiosClientRepository.findWithPaginationByFilterData(
        queryHookData.payload || {},
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationSaveClientValue = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IClientPayloadProps>) => {
      console.log({ payloadData: queryHookData?.payload });
      return AxiosClientRepository.save(
        queryHookData.payload!,
        queryHookData?.serviceOptions
      );
    },
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindClientById = (
  queryHookData: IQueryHookProps<{ id: string }>
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "getClientById", queryHookData],
    queryFn: () =>
      AxiosClientRepository.findById(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchClient = ({
  onSuccess,
  onError,
}: IUseQueryProps<IClientPayloadProps, IClientValueProps>) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IClientPayloadProps>) =>
      AxiosClientRepository.patch(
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

export const useMutationDeleteClient = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosClientRepository.delete(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationActiveClient = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosClientRepository.active(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationSearchClientByTextSearch = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<{ clientTextSearch?: string }>
    ) =>
      AxiosClientRepository.findClientByTextSearch(
        queryHookData?.payload?.clientTextSearch,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationFindClientById = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ clientId: string }>) =>
      AxiosClientRepository.findById(
        queryHookData?.payload!.clientId,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
