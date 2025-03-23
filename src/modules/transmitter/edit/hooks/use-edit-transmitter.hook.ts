import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import { useMutationPatchTransmitter, useQueryFindTransmitterById } from '@core/transmitter/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITransmitterEditProps {
  transmitter: ITransmitterProps | undefined;
  mutateUpdateTransmitter: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  isPendingTransmitter: boolean;
  useFormEditTransmitter: UseFormReturn<any>;
}

export const useEditTransmitter = (transmitterId: string): ITransmitterEditProps => {
  const { data: transmitter, isPending: isPendingTransmitter } = useQueryFindTransmitterById({
    payload: { id: transmitterId },
  });
  const { data: updatedTransmitter, mutateAsync: mutateUpdateTransmitter } =
    useMutationPatchTransmitter(transmitterId, {});
  const useFormEditTransmitter = useForm();
  return {
    transmitter,
    mutateUpdateTransmitter,
    isPendingTransmitter,
    useFormEditTransmitter,
  };
};
