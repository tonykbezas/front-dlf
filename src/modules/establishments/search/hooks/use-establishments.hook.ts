import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import {
  useMutationDeleteEstablishment,
  useMutationFindEstablishmentsWithPaginationByFilterData,
  useQueryGetAllEstablishments,
} from '@core/establishment/use-queries.hook.application';
import { ITaxFilterDataProps, ITaxProps } from '@core/tax/tax.interface.domain';
import { IHttpResponse, IPaginatedDataProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEstablishmentSearchProps {
  establishmentsPaginated: IPaginatedDataProps<IEstablishmentProps[]> | undefined;
  isPendingEstablishmentsPaginated: boolean;
  onSubmitFilterEstablishments: (page?: number) => Promise<void>;
  useFormFilterEstablishments: UseFormReturn<ITaxFilterDataProps>;
  onCleanFilterEstablishments: () => Promise<void>;
  allEstablishments: IEstablishmentProps[] | undefined;
  isPendingAllEstablishments: boolean;
  mutateDeleteEstablishment: UseMutateAsyncFunction<any, Error, any, unknown>;
  isPendingDeleteEstablishment: boolean;
}

export const useEstablishments = (): IEstablishmentSearchProps => {
  const useFormFilterEstablishments = useForm<ITaxFilterDataProps>();
  const {
    data: establishmentsPaginated,
    isPending: isPendingEstablishmentsPaginated,
    mutateAsync: mutateEstablishmentsPaginated,
  } = useMutationFindEstablishmentsWithPaginationByFilterData({});

  const getEstablishmentsPaginated = async (): Promise<void> => {
    await mutateEstablishmentsPaginated({});
  };

  useEffect(() => {
    getEstablishmentsPaginated();
  }, []);

  const onSubmitFilterEstablishments = async (page?: number): Promise<void> => {
    const formData: ITaxFilterDataProps = useFormFilterEstablishments.getValues();
    await mutateEstablishmentsPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanFilterEstablishments = async (): Promise<void> => {
    useFormFilterEstablishments.reset();
    // await mutateEstablishmentsPaginated({});
  };

  const { data: allEstablishments, isPending: isPendingAllEstablishments } =
    useQueryGetAllEstablishments({});

  const { mutateAsync: mutateDeleteEstablishment, isPending: isPendingDeleteEstablishment } =
    useMutationDeleteEstablishment({});

  return {
    establishmentsPaginated,
    isPendingEstablishmentsPaginated,
    onSubmitFilterEstablishments,
    useFormFilterEstablishments,
    onCleanFilterEstablishments,
    allEstablishments,
    isPendingAllEstablishments,
    mutateDeleteEstablishment,
    isPendingDeleteEstablishment
  };
};
