import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosUserRepository } from './user-repository.service.infrastructure';
import { IUserFilterDataProps, IUserPayload } from './user.interface.domain';

export const useQueryGetAllUsers = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allUsers', queryHookData],
    queryFn: () => AxiosUserRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
    initialData: [],
  });
};

export const useMutationFindUsersWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IFilterPaginationDataProps<IUserFilterDataProps>>) =>
      AxiosUserRepository.findWithPaginationByFilterData(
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

export const useMutationSaveUser = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IUserPayload>) =>
      AxiosUserRepository.save(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindUserById = (queryHookData: IQueryHookProps<{ id: string }>) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getUserById', queryHookData],
    queryFn: () =>
      AxiosUserRepository.findById(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchUser = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IUserPayload>) =>
      AxiosUserRepository.patch(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteUser = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosUserRepository.delete(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationActiveUser = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosUserRepository.active(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationFindUserById = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosUserRepository.findById(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};