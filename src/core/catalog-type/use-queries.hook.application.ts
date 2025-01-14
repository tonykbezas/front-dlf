import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQuery,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosCatalogTypeRepository } from './catalog-type-repository.service.infrastructure';
import { ICatalogTypeFilterDataProps, ICatalogTypeProps } from './catalogue-type.interface.domain';

export const useQueryGetAllCatalogsTypes = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allCatalogsType', queryHookData],
    queryFn: () => AxiosCatalogTypeRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindCatalogueTypesWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<IFilterPaginationDataProps<ICatalogTypeFilterDataProps>>,
    ) =>
      AxiosCatalogTypeRepository.findWithPaginationByFilterData(
        queryHookData?.payload || {},
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error: any) => {
      onError && onError(error);
    },
    retry: false,
  });
};

export const useMutationSaveCatalogueType = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ICatalogTypeProps>) =>
      AxiosCatalogTypeRepository.save(queryHookData.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindCatalogueTypeById = (
  queryHookData: IQueryHookProps<{ id: string }>,
): IUseQuery<ICatalogTypeProps[]> => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'catalogTypeById', queryHookData],
    queryFn: () =>
      AxiosCatalogTypeRepository.findById(queryHookData.payload!.id, queryHookData?.serviceOptions),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchCatalogueType = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ICatalogTypeProps>) =>
      AxiosCatalogTypeRepository.patch(queryHookData.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteCatalogueType = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosCatalogTypeRepository.delete(queryHookData.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationActiveCatalogueType = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosCatalogTypeRepository.active(queryHookData.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => {
      onError && onError(error);
    },
    retry: false,
  });
};
