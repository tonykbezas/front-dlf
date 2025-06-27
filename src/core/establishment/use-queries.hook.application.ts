import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosEstablishmentRepository } from "./establishment-repository.service.infrastructure";
import {
  IEstablishmentFilterDataProps,
  IEstablishmentPayload,
  IEstablishmentProps,
} from "./establishment.interface.domain";

export const useQueryGetAllEstablishments = (
  queryHookData: IQueryHookProps
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allEstablishments", queryHookData],
    queryFn: () =>
      AxiosEstablishmentRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindEstablishmentsWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<IEstablishmentFilterDataProps>
      >
    ) =>
      AxiosEstablishmentRepository.findWithPaginationByFilterData(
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

export const useMutationSaveEstablishment = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IEstablishmentPayload>) =>
      AxiosEstablishmentRepository.save(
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

export const useQueryFindEstablishmentById = (
  queryHookData: IQueryHookProps<{ id: string }>
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "getEstablishmentById", queryHookData],
    queryFn: () =>
      AxiosEstablishmentRepository.findById(
        queryHookData.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchEstablishment = (
  id: string,
  { onSuccess, onError }: IUseQueryProps
) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<any>) =>
      AxiosEstablishmentRepository.patch(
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

export const useMutationDeleteEstablishment = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosEstablishmentRepository.delete(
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

export const useQueryGetAllEstablishmentsByTransmitterId = (
  queryHookData: IQueryHookProps<{ transmitterId: string }>
) => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "allEstablishmentsByTransmitterId",
      queryHookData,
    ],
    queryFn: () =>
      AxiosEstablishmentRepository.findByTransmitterId(
        queryHookData.payload!.transmitterId,
        queryHookData?.serviceOptions
      ),
    retry: false,
  });
};

export const useMutationFindAllEstablishmentsByTransmitterId = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<{ transmitterId: string | undefined }>
    ) =>
      AxiosEstablishmentRepository.findByTransmitterId(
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

export const useMutationFindEstablishmentById = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<{ establishmentId: string | undefined }>
    ) =>
      AxiosEstablishmentRepository.findById(
        queryHookData.payload!.establishmentId,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindAllEstablishmentByUserId = (
  queryHookData: IQueryHookProps<{ userId?: string }>
) => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "getEstablishmentUserByUserId",
      queryHookData,
    ],
    queryFn: () =>
      AxiosEstablishmentRepository.findAllByUserId(
        queryHookData.payload!.userId,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

