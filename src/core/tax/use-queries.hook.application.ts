import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosTaxRepository } from "./tax-repository.service.infrastructure";
import { ITaxFilterDataProps, ITaxPayload } from "./tax.interface.domain";

export const useQueryGetAllTaxes = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allTaxes", queryHookData],
    queryFn: () => AxiosTaxRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindTaxesWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<ITaxFilterDataProps>
      >
    ) =>
      AxiosTaxRepository.findWithPaginationByFilterData(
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

export const useMutationSaveTax = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ITaxPayload>) =>
      AxiosTaxRepository.save(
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

export const useQueryFindTaxById = (
  queryHookData: IQueryHookProps<{ id: string }>
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "getTaxById", queryHookData],
    queryFn: () =>
      AxiosTaxRepository.findById(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchTax = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ITaxPayload>) =>
      AxiosTaxRepository.patch(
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

export const useMutationDeleteTax = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosTaxRepository.delete(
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

export const useMutationActiveTax = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosTaxRepository.active(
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

export const useMutationGetAllTaxes = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps) =>
      AxiosTaxRepository.findAll(queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
