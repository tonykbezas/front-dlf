import { ITaxProps } from '@core/tax/tax.interface.domain';
import { useMutationPatchTax, useQueryFindTaxById } from '@core/tax/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITaxEditProps {
  tax: ITaxProps | undefined;
  mutateUpdateTax: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  isPendingTax: boolean;
  useFormEditTax: UseFormReturn<any>;
}

export const useEditTax = (taxId: string): ITaxEditProps => {
  const { data: tax, isPending: isPendingTax } = useQueryFindTaxById({ payload: { id: taxId } });
  const { data: updatedTax, mutateAsync: mutateUpdateTax } = useMutationPatchTax({});
  const useFormEditTax = useForm();
  return {
    tax,
    mutateUpdateTax,
    isPendingTax,
    useFormEditTax,
  };
};
