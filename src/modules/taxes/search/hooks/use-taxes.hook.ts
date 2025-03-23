import { ITaxFilterDataProps, ITaxProps } from '@core/tax/tax.interface.domain';
import {
  useMutationActiveTax,
  useMutationDeleteTax,
  useMutationFindTaxesWithPaginationByFilterData,
  useQueryGetAllTaxes,
} from '@core/tax/use-queries.hook.application';
import { IHttpResponse, IPaginatedDataProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITaxSearchProps {
  taxesPaginated: IPaginatedDataProps<ITaxProps[]> | undefined;
  isPendingTaxesPaginated: boolean;
  onSubmitFilterTaxes: (page?: number) => Promise<void>;
  useFormFilterTaxes: UseFormReturn<ITaxFilterDataProps>;
  onCleanFilterTaxes: () => Promise<void>;
  allTaxes: ITaxProps[] | undefined;
  isPendingAllTaxes: boolean;
  mutateDeleteTax: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  isPendingDeleteTax: boolean;
  mutateActiveTax: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  isPendingActiveTax: boolean;
}

export const useTaxes = (): ITaxSearchProps => {
  const useFormFilterTaxes = useForm<ITaxFilterDataProps>({ defaultValues: { status: '1' } });
  // useFormFilterTaxes.setValue('status', '1');
  const {
    data: taxesPaginated,
    isPending: isPendingTaxesPaginated,
    mutateAsync: mutateTaxesPaginated,
  } = useMutationFindTaxesWithPaginationByFilterData({});

  const getTaxesPaginated = async (): Promise<void> => {
    await mutateTaxesPaginated({
      payload: {
        filterData: { status: '1' },
        paginationData: { page: 1 },
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
  };

  const onSubmitFilterTaxes = async (page?: number): Promise<void> => {
    const formData: ITaxFilterDataProps = useFormFilterTaxes.getValues();
    console.log({ formData });
    await mutateTaxesPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
  };

  const onCleanFilterTaxes = async (): Promise<void> => {
    useFormFilterTaxes.reset();
  };

  const { data: allTaxes, isPending: isPendingAllTaxes } = useQueryGetAllTaxes({});

  const { mutateAsync: mutateDeleteTax, isPending: isPendingDeleteTax } = useMutationDeleteTax({});

  const { mutateAsync: mutateActiveTax, isPending: isPendingActiveTax } = useMutationActiveTax({});

  useEffect(() => {
    getTaxesPaginated(); // Ejecuta la consulta solo cuando status esté configurado
  }, []);
  return {
    taxesPaginated,
    isPendingTaxesPaginated,
    onSubmitFilterTaxes,
    useFormFilterTaxes,
    onCleanFilterTaxes,
    allTaxes,
    isPendingAllTaxes,
    mutateDeleteTax,
    isPendingDeleteTax,
    mutateActiveTax,
    isPendingActiveTax,
  };
};
