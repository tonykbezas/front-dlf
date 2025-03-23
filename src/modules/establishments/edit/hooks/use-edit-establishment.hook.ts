import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import {
  useMutationPatchEstablishment,
  useQueryFindEstablishmentById,
} from '@core/establishment/use-queries.hook.application';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IEstablishmentEditProps {
  establishment: IEstablishmentProps | undefined;
  mutateUpdateEstablishment: UseMutateFunction<any, Error, any, unknown>;
  isPendingEstablishment: boolean;
  useFormEditEstablishment: UseFormReturn<any>;
}

export const useEditEstablishment = (establishmentId: string): IEstablishmentEditProps => {
  const { data: establishment, isPending: isPendingEstablishment } = useQueryFindEstablishmentById({
    payload: { id: establishmentId },
  });
  const { data: updatedEstablishment, mutateAsync: mutateUpdateEstablishment } =
    useMutationPatchEstablishment(establishmentId, {});
  const useFormEditEstablishment = useForm();
  return {
    establishment,
    mutateUpdateEstablishment,
    isPendingEstablishment,
    useFormEditEstablishment,
  };
};
