import { ITransmitterPayload } from '@core/transmitter/transmitter.interface.domain';
import { useMutationSaveTransmitter } from '@core/transmitter/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface ITransmiterSaveProps {
  mutateSaveTransmitter: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormTransmitter: UseFormReturn<ITransmitterPayload>;
  isPendingSaveTransmitter: boolean;
}

export const useTransmitter = (): ITransmiterSaveProps => {
  const useFormTransmitter = useForm<ITransmitterPayload>();
  const { mutate: mutateSaveTransmitter, isPending: isPendingSaveTransmitter } = useMutationSaveTransmitter({});
  return {
    mutateSaveTransmitter,
    useFormTransmitter,
    isPendingSaveTransmitter,
  };
};
