import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import {
  IClientsFilterDataProps,
  IClientValueProps,
} from "@core/client/client-value.interface.domain";
import {
  useMutationActiveClient,
  useMutationDeleteClient,
  useMutationFindClientsWithPaginationByFilterData,
} from "@core/client/use-queries.hook.application";
import {
  IHttpResponse,
  IPaginatedDataProps,
  IQueryHookProps,
} from "@interfaces/global.interface";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export interface IClientsSearchProps {
  allClientTypes: ICatalogValueProps[] | undefined;
  clientsPaginated: IPaginatedDataProps<IClientValueProps[]> | undefined;
  isPendingClientsPaginated: boolean;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  useFormFilterClients: UseFormReturn<IClientsFilterDataProps>;
  onCleanFilterClients: () => Promise<void>;
  mutateDeleteClient: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  isPendingDeleteClient: boolean;
  mutateActiveClient: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{ id: string }>,
    unknown
  >;
  isPendingActiveClient: boolean;
}

const formFilterClientsDefaultValues: IClientsFilterDataProps = {
  clientTypeCode: undefined,
  identityNumber: undefined,
  name: undefined,
  status: "1",
};

export const useClients = (): IClientsSearchProps => {
  const useFormFilterClients = useForm<IClientsFilterDataProps>({
    defaultValues: formFilterClientsDefaultValues,
  });

  const { data: allClientTypes, isPending: isPendingAllClientTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE },
      serviceOptions: { showAlertMessage: false },
    });

  const {
    data: clientsPaginated,
    isPending: isPendingClientsPaginated,
    mutateAsync: mutateClientsPaginated,
  } = useMutationFindClientsWithPaginationByFilterData({});

  useEffect(() => {
    onSubmitFilterClients(0);
  }, []);

  const onSubmitFilterClients = async (page?: number): Promise<void> => {
    const formData: IClientsFilterDataProps = useFormFilterClients.getValues();
    await mutateClientsPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanFilterClients = async (): Promise<void> => {
    useFormFilterClients.reset();
  };

  const { mutateAsync: mutateDeleteClient, isPending: isPendingDeleteClient } =
    useMutationDeleteClient({});

  const { mutateAsync: mutateActiveClient, isPending: isPendingActiveClient } =
    useMutationActiveClient({});

  return {
    allClientTypes,
    clientsPaginated,
    isPendingClientsPaginated,
    onSubmitFilterClients,
    useFormFilterClients,
    onCleanFilterClients,
    mutateDeleteClient,
    isPendingDeleteClient,
    mutateActiveClient,
    isPendingActiveClient,
  };
};
