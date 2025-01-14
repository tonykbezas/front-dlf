import { IClientFilterDataProps, IClientValueProps } from '@core/client/client-value.interface.domain';
import {
  useMutationActiveClient,
  useMutationDeleteClient,
  useMutationFindClientWithPaginationByFilterData,
  useQueryGetAllClients,
} from '@core/client/use-queries.hook.application';
import { IHttpResponse, IPaginatedDataProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IClientSearchProps {
  clientsPaginated: IPaginatedDataProps<IClientValueProps[]> | undefined;
  isPendingClientsPaginated: boolean;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  useFormFilterClients: UseFormReturn<IClientFilterDataProps>;
  onCleanFilterClients: () => Promise<void>;
  allClients: IClientValueProps[] | undefined;
  isPendingAllClients: boolean;
  mutateDeleteClient: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  isPendingDeleteClient: boolean;
  mutateActiveClient: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  isPendingActiveClient: boolean;
}

export const useClients = (): IClientSearchProps => {
  const useFormFilterClients = useForm<IClientFilterDataProps>();
  const {
    data: clientsPaginated,
    isPending: isPendingClientsPaginated,
    mutateAsync: mutateClientsPaginated,
  } = useMutationFindClientWithPaginationByFilterData({});

  const getClientsPaginated = async (): Promise<void> => {
    await mutateClientsPaginated({});
  };

  useEffect(() => {
    getClientsPaginated();
  }, []);

  const onSubmitFilterClients = async (page?: number): Promise<void> => {
    const formData: IClientFilterDataProps = useFormFilterClients.getValues();
    await mutateClientsPaginated({payload:{
      filterData: formData,
      paginationData: { page: page || 1 },
    }, serviceOptions: {
      showAlertMessage: true
    }});
  };

  const onCleanFilterClients = async (): Promise<void> => {
    useFormFilterClients.reset();
  };

  const { data: allClients, isPending: isPendingAllClients } = useQueryGetAllClients({});

  const { mutateAsync: mutateDeleteClient, isPending: isPendingDeleteClient } = useMutationDeleteClient({});

  const { mutateAsync: mutateActiveClient, isPending: isPendingActiveClient } = useMutationActiveClient({});

  return {
    clientsPaginated,
    isPendingClientsPaginated,
    onSubmitFilterClients,
    useFormFilterClients,
    onCleanFilterClients,
    allClients,
    isPendingAllClients,
    mutateDeleteClient,
    isPendingDeleteClient,
    mutateActiveClient,
    isPendingActiveClient
  };
};

