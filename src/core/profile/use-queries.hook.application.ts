import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosProfileRepository } from './profile-repository.service.infrastructure';
import { IProfileFilterDataProps, IProfilePayload } from './profile.interface.domain';

export const useQueryGetAllProfilees = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allProfilees', queryHookData],
    queryFn: () => AxiosProfileRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindProfileesWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IFilterPaginationDataProps<IProfileFilterDataProps>>) =>
      AxiosProfileRepository.findWithPaginationByFilterData(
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

export const useMutationSaveProfile = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IProfilePayload>) =>
      AxiosProfileRepository.save(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindProfileById = (queryHookData: IQueryHookProps<{ id: string }>) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getProfileById', queryHookData],
    queryFn: () =>
      AxiosProfileRepository.findById(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchProfile = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IProfilePayload>) =>
      AxiosProfileRepository.patch(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteProfile = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosProfileRepository.delete(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationActiveProfile = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosProfileRepository.active(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
