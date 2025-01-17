import { IProfileProps } from '@core/profile/profile.interface.domain';
import { useMutationPatchProfile, useQueryFindProfileById } from '@core/profile/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IProfileEditProps {
  profile: IProfileProps | undefined;
  mutateUpdateProfile: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  isPendingProfile: boolean;
  useFormEditProfile: UseFormReturn<any>;
}

export const useEditProfile = (profileId: string): IProfileEditProps => {
  const { data: profile, isPending: isPendingProfile } = useQueryFindProfileById({ payload: { id: profileId } });
  const { data: updatedProfile, mutateAsync: mutateUpdateProfile } = useMutationPatchProfile({});
  const useFormEditProfile = useForm();
  return {
    profile,
    mutateUpdateProfile,
    isPendingProfile,
    useFormEditProfile,
  };
};
