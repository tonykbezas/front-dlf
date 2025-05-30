import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from "@interfaces/global.interface";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosProductRepository } from "./product-repository.service.infrastructure";
import {
  IProductFilterDataProps,
  IProductPayload,
  IProductProps,
} from "./product.interface.domain";

export const useQueryGetAllProduct = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "allProducts", queryHookData],
    queryFn: () =>
      AxiosProductRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindProductWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<
        IFilterPaginationDataProps<IProductFilterDataProps>
      >
    ) =>
      AxiosProductRepository.findWithPaginationByFilterData(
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

export const useMutationSaveProduct = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IProductPayload>) =>
      AxiosProductRepository.save(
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

export const useQueryFindProductById = (
  queryHookData: IQueryHookProps<{ id: string }>
): IUseQuery<IProductProps> => {
  return useQuery({
    queryKey: [queryHookData.queryKey || "getProductById", queryHookData],
    queryFn: () =>
      AxiosProductRepository.findById(
        queryHookData.payload!.id,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchProduct = (
  id: string,
  { onSuccess, onError }: IUseQueryProps
) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IProductPayload>) =>
      AxiosProductRepository.patch(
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

export const useMutationDeleteProduct = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosProductRepository.delete(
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

export const useMutationActiveProduct = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosProductRepository.active(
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

export const useMutationSearchProductByTextSearch = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<{ productTextSearch?: string }>
    ) =>
      AxiosProductRepository.findProductsByTextSearch(
        queryHookData?.payload?.productTextSearch,
        queryHookData?.serviceOptions
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationFindProductById = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosProductRepository.findById(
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
