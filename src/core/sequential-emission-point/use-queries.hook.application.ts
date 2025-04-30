import { IQueryHookProps, IUseQueryProps } from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosSequentialEmissionPointRepository } from './sequential-emission-point-repository.service.infrastructure';
import { ISequentialEmissionPointPayloadProps } from './sequential-emission-point.interface.domain';

export const useMutationSaveSequentialEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ISequentialEmissionPointPayloadProps>) =>
      AxiosSequentialEmissionPointRepository.save(
        queryHookData?.payload!,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindSequentialEmissionPointById = (
  queryHookData: IQueryHookProps<{ id: string }>,
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getEmissionPointById', queryHookData],
    queryFn: () =>
      AxiosSequentialEmissionPointRepository.findById(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions,
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchSequentialEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ISequentialEmissionPointPayloadProps>) =>
      AxiosSequentialEmissionPointRepository.patch(
        queryHookData?.payload!,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteSequentialEmissionPoint = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosSequentialEmissionPointRepository.delete(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationFindAllSequentialByEmissionPointId = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ emissionPointId: string }>) =>
      AxiosSequentialEmissionPointRepository.findByEmissionPointId(
        queryHookData?.payload!.emissionPointId,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};
