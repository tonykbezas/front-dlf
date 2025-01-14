import { IProfilePayload } from '@core/profile/profile.interface.domain';
import { useMutationSaveProfile } from '@core/profile/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IProfileSaveProps {
  mutateSaveProfile: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormProfile: UseFormReturn<IProfilePayload>;
  isPendingSaveProfile: boolean;
}

export const useProfile = (): IProfileSaveProps => {
  const useFormProfile = useForm<IProfilePayload>();
  const { mutate: mutateSaveProfile, isPending: isPendingSaveProfile } = useMutationSaveProfile({});
  return {
    mutateSaveProfile,
    useFormProfile,
    isPendingSaveProfile,
  };
};
