import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import SwitchInputComponent from '@molecules/data-inputs/switch-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import FileInputComponent from '@molecules/data-inputs/file-input.component';
import ImageUploadPreviewComponent from '@molecules/data-inputs/image-input.component';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';

export interface ITransmitterEditValues {
  transmitter: ITransmitterProps | undefined;
  isPendingTransmitter: boolean;
}

export const TransmitterSharedContainer = ({
  useFormTransmitter,
  defaultValues,
  transmitterTypes,
  transmitterTaxRegimeTypes,
}: {
  useFormTransmitter: UseFormReturn<any>;
  defaultValues?: ITransmitterEditValues;
  transmitterTypes?: any;
  transmitterTaxRegimeTypes?: any;
}) => {
  const { setValue, watch, register } = useFormTransmitter;
  useEffect(() => {
    if (defaultValues) {
      const transmitterPayload = {
        businessName: defaultValues.transmitter?.businessName,
        tradename: defaultValues.transmitter?.tradename,
        rucNumber: defaultValues.transmitter?.rucNumber,
        retentionAgent: defaultValues.transmitter?.retentionAgent === 'SI' ? true : false,
        obligedAccounting: defaultValues.transmitter?.obligedAccounting === 'SI' ? true : false,
        taxpayer: defaultValues.transmitter?.taxpayer,
        logo: defaultValues.transmitter?.logo,
        electronicSignature: defaultValues.transmitter?.electronicSignature,
        keyElectronicSignature: defaultValues.transmitter?.keyElectronicSignature,
        microenterpriseRegime:
          defaultValues.transmitter?.microenterpriseRegime === 'SI' ? true : false,
      };
      console.log({ transmitterPayload });
      useFormTransmitter.reset({ ...transmitterPayload });
    }
  }, [defaultValues?.isPendingTransmitter]);
  return (
    <div className="grid-row-columns">
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Razón social: *',
        }}
        inputDataComponentProps={{
          ...register('businessName'),
          placeholder: 'Ej.: IMP001',
          onChange: (data) => {
            setValue('businessName', data?.target?.value);
          },
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre comercial:',
        }}
        inputDataComponentProps={{
          ...register('tradename'),
          placeholder: 'Ej.: IMP001',
          onChange: (data) => {
            setValue('tradename', data?.target?.value);
          },
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Dirección matriz:  *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Impuesto a la renta',
          onChange: (data) => {
            setValue('completeAddress', data?.target?.value);
          },
          value: watch('completeAddress'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Celular:',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('mobilePhone', data?.target?.value);
          },
          value: watch('mobilePhone'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Teléfono:',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 0987371697',
          onChange: (data) => {
            setValue('conventionalPhone', data?.target?.value);
          },
          value: watch('conventionalPhone'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'RUC: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('rucNumber', data?.target?.value);
          },
          value: watch('rucNumber'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Agente de retención: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('retentionAgent', data?.target?.value);
          },
          value: watch('retentionAgent'),
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: '' }}
        titleTextComponentProps={{ text: "Tipo de emisor: *" }}
        inputDataComponentProps={{
          options: transmitterTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("transmitterTypeCode", data?.value);
          },
          value: watch("transmitterTypeCode") || null,
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: '' }}
        titleTextComponentProps={{ text: "Tipo de regimen tributario: *" }}
        inputDataComponentProps={{
          options: transmitterTaxRegimeTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("transmitterTaxRegimeTypeCode", data?.value);
          },
          value: watch("transmitterTaxRegimeTypeCode") || null,
        }}
      />
      <FileInputComponent
        titleTextComponentProps={{ text: 'Firma electronica: *' }}
        inputDataComponentProps={{}}
        onFileSelected={(file) => {
          setValue('electronicSignature', file); // <- Guarda el archivo como File en react-hook-form
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Clave firma electronica: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('keyElectronicSignature', data?.target?.value);
          },
          value: watch('keyElectronicSignature'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Email',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: kentucky@kfc.com',
          onChange: (data) => {
            setValue('email', data?.target?.value);
          },
          value: watch('email'),
        }}
      />
      <FileInputComponent 
        titleTextComponentProps={{ text: 'Logo' }} 
        inputDataComponentProps={{}}
          onFileSelected={(file) => {
          setValue('logo', file);
        }} 
      />
      <SwitchInputComponent
        titleTextComponentProps={{
          text: 'Regimen de microempresas:',
        }}
        inputDataComponentProps={{
          switchComponentProps: {
            checked: watch('microenterpriseRegime'),
            onChange: (data) => {
              setValue('microenterpriseRegime', data?.value);
            },
          },
        }}
      />
      <SwitchInputComponent
        titleTextComponentProps={{
          text: 'Obligado a llevar contabilidad:',
        }}
        inputDataComponentProps={{
          switchComponentProps: {
            checked: watch('obligedAccounting'),
            onChange: (data) => {
              setValue('obligedAccounting', data?.value);
            },
          },
        }}
      />
      {/* <ImageUploadPreviewComponent
        // componentContainerProps={{ className: 'w-1/3 mx-auto' }}
        // titleTextComponentProps={{
        //   text: 'Subir imagen de perfil',
        //   textProps: { className: 'text-lg text-center text-gray-600' },
        // }}
        inputDataComponentProps={{
          name: 'profile-image',
          accept: 'image/*',
          chooseLabel: 'Subir Imagen',
        }}
        // errorComponentProps={{
        //   text: '',
        // }}
        // imageProps={{
        //   preview: true,
        //   alt: 'Previsualización de la imagen',
        // }}
      /> */}
    </div>
  );
};
