import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import { useMutationPatchTransmitter, useQueryFindTransmitterById } from '@core/transmitter/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { zodResolver } from '@hookform/resolvers/zod';
import { TransmitterFormSchema, TransmitterFormSchemaProps } from '@modules/transmitter/shared/schemas/transmitter-form.chema';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITransmitterEditProps {
  transmitter: ITransmitterProps | undefined;
  mutateUpdateTransmitter: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  isPendingTransmitter: boolean;
  useFormEditTransmitter: UseFormReturn<TransmitterFormSchemaProps>;
}

export const useEditTransmitter = (transmitterId: string): ITransmitterEditProps => {
  const { data: transmitter, isPending: isPendingTransmitter } = useQueryFindTransmitterById({
    payload: { id: transmitterId },
  });

  const { mutateAsync: mutateUpdateTransmitter } =
    useMutationPatchTransmitter(transmitterId, {});

  const useFormEditTransmitter = useForm<TransmitterFormSchemaProps>({
    defaultValues: {
      businessName: '',
      rucNumber: '',
      obligedAccounting: false,
      microenterpriseRegime: false,
      email: '',
    },
    resolver: zodResolver(TransmitterFormSchema),
  });

  return {
    transmitter,
    mutateUpdateTransmitter,
    isPendingTransmitter,
    useFormEditTransmitter,
  };
};
