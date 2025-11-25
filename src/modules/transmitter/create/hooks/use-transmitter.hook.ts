import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { useMutationSaveTransmitter } from '@core/transmitter/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { zodResolver } from '@hookform/resolvers/zod';
import { TransmitterFormSchema, TransmitterFormSchemaProps } from '@modules/transmitter/shared/schemas/transmitter-form.chema';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn, SubmitErrorHandler } from 'react-hook-form';

export interface ITransmiterSaveProps {
  mutateSaveTransmitter: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormTransmitter: UseFormReturn<TransmitterFormSchemaProps>;
  isPendingSaveTransmitter: boolean;
  transmitterTypes: any;
  transmitterTaxRegimeTypes: any;
  isPendingTransmitterTaxRegimeTypes: boolean;
  onSubmitCreateTransmitter: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useTransmitter = (): ITransmiterSaveProps => {
  const useFormTransmitter = useForm<TransmitterFormSchemaProps>({
    defaultValues: {
      businessName: '',
      rucNumber: '',
      obligedAccounting: false,
      microenterpriseRegime: false,
      email: '',
    },
    resolver: zodResolver(TransmitterFormSchema),
  });

  const { mutate: mutateSaveTransmitter, isPending: isPendingSaveTransmitter } = useMutationSaveTransmitter({});

  const {
    data: transmitterTypes,
    isPending: isPendingTransmitterTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.TRANSMITTER_TYPES },
  });

  const {
    data: transmitterTaxRegimeTypes,
    isPending: isPendingTransmitterTaxRegimeTypes,
  } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.TRANSMITTER_TAX_REGIME_TYPES },
  });

  const handleSubmitCreateTransmitter = async () => {
    console.log('handleSubmitCreateTransmitter called');
    const data: TransmitterFormSchemaProps = useFormTransmitter.getValues();
    console.log('Form data:', data);

    const formData = new FormData();

    // Campos de texto normales
    formData.append('businessName', data.businessName);
    formData.append('tradename', data.tradename || '');
    formData.append('completeAddress', data.completeAddress || '');
    formData.append('mobilePhone', data.mobilePhone || '');
    formData.append('rucNumber', data.rucNumber);
    formData.append('retentionAgent', data.retentionAgent || '');
    formData.append('typeTransmitterCode', data.typeTransmitterCode || '');
    formData.append('keyElectronicSignature', data.keyElectronicSignature || '');
    formData.append('taxpayer', data.taxpayer || '');

    formData.append('microenterpriseRegime', data.microenterpriseRegime ? 'SI' : 'NO');
    formData.append('obligedAccounting', data.obligedAccounting ? 'SI' : 'NO');
    formData.append('email', data.email);

    // Firma electrónica (archivo)
    if (data.electronicSignature instanceof File) {
      formData.append('electronicSignature', data.electronicSignature);
    }

    // Si tienes un logo u otro archivo, haz lo mismo:
    if (data.logo instanceof File) {
      formData.append('logo', data.logo);
    }

    console.log('About to call mutateSaveTransmitter');
    mutateSaveTransmitter({
      payload: formData,
      serviceOptions: { showAlertMessage: true },
    });
  };

  const onInvalidSubmit: SubmitErrorHandler<TransmitterFormSchemaProps> = (errors) => {
    console.warn('Validation errors in Transmitter form:', errors);
  };
  const onSubmitCreateTransmitter = useFormTransmitter.handleSubmit(
    handleSubmitCreateTransmitter,
    onInvalidSubmit
  );


  return {
    mutateSaveTransmitter,
    useFormTransmitter,
    isPendingSaveTransmitter,
    transmitterTypes,
    // isPendingTransmitterTypes,
    transmitterTaxRegimeTypes,
    isPendingTransmitterTaxRegimeTypes,
    onSubmitCreateTransmitter,
  };

};
