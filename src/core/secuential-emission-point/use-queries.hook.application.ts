import { IQueryHookProps, IUseQueryProps } from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosSecuentialEmissionPointRepository } from './secuential-emission-point-repository.service.infrastructure';
import { ISecuentialEmissionPointPayloadProps } from './secuential-emission-point.interface.domain';

export const useMutationSaveSecuentialEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ISecuentialEmissionPointPayloadProps>) =>
      AxiosSecuentialEmissionPointRepository.save(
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

export const useQueryFindSecuentialEmissionPointById = (
  queryHookData: IQueryHookProps<{ id: string }>,
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getEmissionPointById', queryHookData],
    queryFn: () =>
      AxiosSecuentialEmissionPointRepository.findById(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions,
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchSecuentialEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<ISecuentialEmissionPointPayloadProps>) =>
      AxiosSecuentialEmissionPointRepository.patch(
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

export const useMutationDeleteSecuentialEmissionPoint = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosSecuentialEmissionPointRepository.delete(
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

export const useMutationFindAllSecuentialsByEmissionPointId = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ emissionPointId: string }>) =>
      AxiosSecuentialEmissionPointRepository.findByEmissionPointId(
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
