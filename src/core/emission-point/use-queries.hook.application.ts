import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosEmissionPointRepository } from './emission-point-repository.service.infrastructure';
import {
  IEmissionPointFilterDataProps,
  IEmissionPointPayload,
} from './emission-point.interface.domain';

export const useQueryGetAllEmissionPoints = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allEmissionPoints', queryHookData],
    queryFn: () => AxiosEmissionPointRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindEmissionPointsWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (
      queryHookData: IQueryHookProps<IFilterPaginationDataProps<IEmissionPointFilterDataProps>>,
    ) =>
      AxiosEmissionPointRepository.findWithPaginationByFilterData(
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

export const useMutationSaveEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IEmissionPointPayload>) =>
      AxiosEmissionPointRepository.save(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindEmissionPointById = (queryHookData: IQueryHookProps<{ id: string }>) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getEmissionPointById', queryHookData],
    queryFn: () =>
      AxiosEmissionPointRepository.findById(
        queryHookData?.payload!.id,
        queryHookData?.serviceOptions,
      ),
    retry: false,
    refetchOnMount: true,
  });
};

export const useMutationPatchEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IEmissionPointPayload>) =>
      AxiosEmissionPointRepository.patch(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationDeleteEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosEmissionPointRepository.delete(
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

export const useMutationActiveEmissionPoint = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ id: string }>) =>
      AxiosEmissionPointRepository.active(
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

export const useQueryFindEmissionPointByEstablishmentId = (
  queryHookData: IQueryHookProps<{ establishmentId: string | undefined }>,
) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getEmissionPointByEstablishmentId', queryHookData],
    queryFn: () =>
      queryHookData?.payload!.establishmentId
        ? AxiosEmissionPointRepository.findByEstablishmentId(
            queryHookData?.payload!.establishmentId,
            queryHookData?.serviceOptions,
          )
        : Promise.resolve(undefined),
    retry: false,
    refetchOnMount: true,
    // enabled: !!queryHookData.payload!.establishmentId
  });
};

export const useMutationFindEmissionPointByEstablishmentId = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ establishmentId: string }>) =>
      AxiosEmissionPointRepository.findByEstablishmentId(
        queryHookData?.payload!.establishmentId,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useMutationFindEmissionPointById = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<{ emissionPoint: string }>) =>
      AxiosEmissionPointRepository.findById(
        queryHookData?.payload!.emissionPoint,
        queryHookData?.serviceOptions,
      ),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindAllEmissionPointByUserId = (
  queryHookData: IQueryHookProps<{ userId?: string }>
) => {
  return useQuery({
    queryKey: [
      queryHookData.queryKey || "getEmissionPointByUserId",
      queryHookData,
    ],
    queryFn: () =>
      AxiosEmissionPointRepository.findAllByUserId(
        queryHookData.payload!.userId,
        queryHookData?.serviceOptions
      ),
    retry: false,
    refetchOnMount: true,
  });
};