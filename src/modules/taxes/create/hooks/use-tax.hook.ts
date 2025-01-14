import { ITaxPayload } from '@core/tax/tax.interface.domain';
import { useMutationSaveTax } from '@core/tax/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITaxSaveProps {
  mutateSaveTax: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormTax: UseFormReturn<ITaxPayload>;
  isPendingSaveTax: boolean;
}

export const useTax = (): ITaxSaveProps => {
  const useFormTax = useForm<ITaxPayload>();
  const { mutate: mutateSaveTax, isPending: isPendingSaveTax } = useMutationSaveTax({});
  return {
    mutateSaveTax,
    useFormTax,
    isPendingSaveTax,
  };
};
