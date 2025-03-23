import { IEstablishmentPayload } from '@core/establishment/establishment.interface.domain';
import { useMutationSaveEstablishment } from '@core/establishment/use-queries.hook.application';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEstablishmentSaveProps {
  mutateSaveEstablishment: UseMutateFunction<any, Error, any, unknown>;
  useFormEstablishment: UseFormReturn<IEstablishmentPayload>;
  isPendingSaveEstablishment: boolean;
}

export const useEstablishment = (): IEstablishmentSaveProps => {
  const useFormEstablishment = useForm<IEstablishmentPayload>();
  const { mutate: mutateSaveEstablishment, isPending: isPendingSaveEstablishment } = useMutationSaveEstablishment({});
  return {
    mutateSaveEstablishment,
    useFormEstablishment,
    isPendingSaveEstablishment,
  };
};
