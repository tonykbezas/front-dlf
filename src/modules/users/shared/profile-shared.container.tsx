import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { IProfileProps } from '@core/profile/profile.interface.domain';
import { UploadFileInputComponent } from '@molecules/data-inputs/upload-file-input.component';

export interface IProfileEditValues {
  profile: IProfileProps | undefined;
  isPendingProfile: boolean;
}

export const ProfileSharedContainer = ({
  useFormProfile,
  defaultValues,
}: {
  useFormProfile: UseFormReturn<any>;
  defaultValues?: IProfileEditValues;
}) => {
  const { setValue, watch, register } = useFormProfile;

  useEffect(() => {
    if (defaultValues) {
      useFormProfile.reset({
        typeCode: defaultValues?.profile?.type?.code,
        ...defaultValues.profile,
      });
    }
  }, [defaultValues?.isPendingProfile]);
  return (
    <div className="grid-row-columns">
      <UploadFileInputComponent type="image" />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre: *',
        }}
        inputDataComponentProps={{
          ...register('name'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Correo electronico: *',
        }}
        inputDataComponentProps={{
          ...register('code'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Telefono: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Impuesto a la renta',
          onChange: (data) => {
            setValue('value', data?.target?.value);
          },
          value: watch('value'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Dirección: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('codePercentage', data?.target?.value);
          },
          value: watch('codePercentage'),
        }}
      />
    </div>
  );
};
