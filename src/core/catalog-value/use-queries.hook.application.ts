import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosCatalogValueRepository } from './catalog-repository.service.infrastructure';
import { ICatalogFilterDataProps, ICatalogValueProps } from './catalogue-value.interface.domain';

export const useQueryGetAllCatalogue = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allCatalogs', queryHookData],
    queryFn: () => AxiosCatalogValueRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useQueryGetCatalogueByCode = (
  queryHookData: IQueryHookProps<{ catalogTypeCode: string }>,
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'catalogsByTypeCode', queryHookData],
    queryFn: () =>
      AxiosCatalogValueRepository.findByTypeCode(
        queryHookData.payload!.catalogTypeCode,
        queryHookData?.serviceOptions,
      ),
    retry: false,
    initialData: [],
  });
};

export const useMutationFindCatalogueWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<IFilterPaginationDataProps<ICatalogFilterDataProps>>,
    ) =>
      AxiosCatalogValueRepository.findWithPaginationByFilterData(
        queryHookData?.payload || {},
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationSaveCatalogueValue = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ICatalogValueProps>) =>
      AxiosCatalogValueRepository.save(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindCatalogueById = (
  queryHookData: IQueryHookProps<{ id: string }>,
): IUseQuery<ICatalogValueProps> => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'catalogValueById', queryHookData],
    queryFn: () =>
      AxiosCatalogValueRepository.findById(queryHookData.payload!.id, queryHookData?.serviceOptions),
    retry: false,
    refetchOnMount: 'always',
  });
};

export const useMutationPatchCatalogueValue = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ICatalogValueProps>) =>
      AxiosCatalogValueRepository.patch(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteCatalogueValue = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosCatalogValueRepository.delete(
        queryHookData?.payload?.id!,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationActiveCatalogValue = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosCatalogValueRepository.active(
        queryHookData?.payload?.id!,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
