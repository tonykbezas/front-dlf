import { ITransmitterProps } from '@core/transmitter/transmitter.interface.domain';
import SwitchInputComponent from '@molecules/data-inputs/switch-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import FileInputComponent from '@molecules/data-inputs/file-input.component';
import ImageUploadPreviewComponent from '@molecules/data-inputs/image-input.component';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import ToolTipComponent from '@molecules/tooltips/tooltip.component';
import { Message } from 'primereact/message';
import MessageComponent from '@molecules/messages/message.component';
import { classNames } from 'primereact/utils';
import FileUploadComponent from '@molecules/data-inputs/file-upload-button.component';

export interface ITransmitterEditValues {
  transmitter: ITransmitterProps | undefined;
  isPendingTransmitter: boolean;
}

export const TransmitterSharedContainer = ({
  useFormTransmitter,
  defaultValues,
}: {
  useFormTransmitter: UseFormReturn<any>;
  defaultValues?: ITransmitterEditValues;
}) => {
  const { setValue, watch, register, formState: { errors } } = useFormTransmitter;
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
    <div className="flex flex-wrap w-full gap-4">
      <MessageComponent
        containerProps={{ className: "w-full" }}
        messageText='El régimen de microempresas, lo encuentras en el RUC, en la web del SRI.' />
      <TextInputComponent
        errorComponentProps={{ text: errors?.businessName?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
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
        errorComponentProps={{ text: errors?.tradename?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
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
        errorComponentProps={{ text: errors?.completeAddress?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Dirección matriz:  *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Impuesto a la renta',
          onChange: (data) => {
            setValue('contact.0.location.completeAddress', data?.target?.value);
          },
          value: watch('completeAddress'),
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.email?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Correo electronico: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: kentucky@kfc.com',
          onChange: (data) => {
            setValue('email', data?.target?.value);
          },
          value: watch('email'),
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.mobilePhone?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Celular: *',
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
        errorComponentProps={{ text: errors?.conventionalPhone?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Teléfono:',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('contact.0.mobilePhone', data?.target?.value);
          },
          value: watch('contact.0.mobilePhone'),
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.rucNumber?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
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
      <SelectOptionInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        errorComponentProps={{ text: errors?.transmitterTaxRegimeTypeCode?.message }}
        titleTextComponentProps={{ text: "Tipo de regimen tributario: *" }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('electronicSignature', data?.target?.value);
          },
          value: watch('electronicSignature'),
        }}
      />
      <SelectOptionInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        errorComponentProps={{ text: errors?.transmitterTaxRegimeTypeCode?.message }}
        titleTextComponentProps={{ text: "Obligado a llevar contabilidad: *" }}
        inputDataComponentProps={{
          options: transmitterTaxRegimeTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("obligedAccounting", data?.value);
          },
          value: watch("obligedAccounting") || null,
        }}
      />
      <TextInputComponent
        errorComponentProps={{ text: errors?.rucNumber?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Contribuyente especial (Número de resolución):',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('specialContributor', data?.target?.value);
          },
          value: watch('specialContributor'),
        }}
      />
      <SelectOptionInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        errorComponentProps={{ text: errors?.transmitterTaxRegimeTypeCode?.message }}
        titleTextComponentProps={{ text: "Agente de retención: *" }}
        inputDataComponentProps={{
          options: transmitterTaxRegimeTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("retentionAgent", data?.value);
          },
          value: watch("retentionAgent") || null,
        }}
      />
      <SelectOptionInputComponent
        errorComponentProps={{ text: errors?.typeTransmitterCode?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{ text: "Tipo de emisor: *" }}
        inputDataComponentProps={{
          options: transmitterTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("typeTransmitterCode", data?.value);
          },
          value: watch("typeTransmitterCode") || null,
        }}
      />
      
      <FileInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{ text: 'Firma electronica: *' }}
        inputDataComponentProps={{}}
        onFileSelected={(file) => {
          setValue('signature', file); // <- Guarda el archivo como File en react-hook-form
        }}
      />
      {/* <FileUploadComponent
        titleTextComponentProps={{ text: "Firma electronica *:" }}
        onFileSelected={(file) => {
          setValue("electronicSignature", file); // <- lo guardas en react-hook-form
        }}
      /> */}
      <TextInputComponent
        errorComponentProps={{ text: errors?.keyElectronicSignature?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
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
      <FileInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{ text: 'Logo:' }}
        inputDataComponentProps={{}}
        onFileSelected={(file) => {
          setValue('logo', file); // <- Guarda el archivo como File en react-hook-form
        }}
      />
      {/* <FileUploadComponent
        titleTextComponentProps={{ text: "Logo :" }}
        onFileSelected={(file) => {
          setValue("signature", file); // <- lo guardas en react-hook-form
        }}
      /> */}
      {/* <FileInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{ text: 'Logo' }}
        inputDataComponentProps={{}}
        onFileSelected={(file) => {
          setValue('logo', file);
        }}
      /> */}
      <SelectOptionInputComponent
        errorComponentProps={{ text: errors?.typeTransmitterCode?.message }}
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{ text: "Tipo de ambiente: *" }}
        inputDataComponentProps={{
          options: transmitterTypes,
          optionLabel: "name",
          optionValue: 'code',
          placeholder: "seleccionar",
          onChange: (data: any) => {
            setValue("ambientType", data?.value);
          },
          value: watch("ambientType") || null,
        }}
      />
     
      {/* <FileUploadComponent
        // inputDataComponentProps={}
        titleTextComponentProps={{ text: 'Firma electronica *:' }}
      /> */}
      {/* <ToolTipComponent tooltipText="El régimen de microempresas, lo encuentras en el RUC, en la web del SRI." /> */}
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
      <FileInputComponent
        titleTextComponentProps={{ text: 'Firma Electronica' }}
        inputDataComponentProps={{}}
      />
    </div>
  );
};
