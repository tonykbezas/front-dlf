import {
  IFilterPaginationDataProps,
  IQueryHookProps,
  IUseQueryProps,
} from '@interfaces/global.interface';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosElectronicDocumentsRepository } from './electronic-documents-repository.service.infrastructure';
import { IElectronicDocumentFilterDataPayloadProps, IElectronicDocumentPayload } from './electronic-documents.interface.domain';

export const useQueryGetAllElectronicDocuments = (queryHookData: IQueryHookProps) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'allElectronicDocumentses', queryHookData],
    queryFn: () => AxiosElectronicDocumentsRepository.findAll(queryHookData?.serviceOptions),
    retry: false,
  });
};

export const useMutationFindElectronicDocumentsWithPaginationByFilterData = ({
  onSuccess,
  onError,
}: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IFilterPaginationDataProps<IElectronicDocumentFilterDataPayloadProps>>) =>
      AxiosElectronicDocumentsRepository.findWithPaginationByFilterData(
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

export const useMutationSaveElectronicDocuments = ({ onSuccess, onError }: IUseQueryProps) => {
  return useMutation({
    mutationFn: (queryHookData: IQueryHookProps<IElectronicDocumentPayload>) =>
      AxiosElectronicDocumentsRepository.save(queryHookData?.payload!, queryHookData?.serviceOptions),
    onSuccess: (data) => {
      onSuccess && onSuccess(data);
    },
    onError: (error) => onError && onError(error),
    retry: false,
  });
};

export const useQueryFindElectronicDocumentsById = (queryHookData: IQueryHookProps<{ id: string }>) => {
  return useQuery({
    queryKey: [queryHookData.queryKey || 'getElectronicDocumentsById', queryHookData],
    queryFn: () =>
      AxiosElectronicDocumentsRepository.findById(queryHookData?.payload!.id, queryHookData?.serviceOptions),
    retry: false,
    refetchOnMount: true,
  });
};
