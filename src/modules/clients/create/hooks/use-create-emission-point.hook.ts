import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useAppState } from '@contexts/app-state.context';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { IClientPayloadProps } from '@core/client/client-value.interface.domain';
import { useMutationSaveClientValue } from '@core/client/use-queries.hook.application';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IClientFormProps {
  clientTypeCode: string | undefined;
  identificationTypeCode: string | undefined;
  identificationNumber: string | undefined;
  fullName: string | undefined;
  email: string | undefined;
  mobilePhone: string | undefined;
  completeAddress: string | undefined;
}

export const defaultCLientFormValues: IClientFormProps = {
  clientTypeCode: '',
  identificationTypeCode: '',
  fullName: '',
  identificationNumber: '',
  email: '',
  mobilePhone: '',
  completeAddress: '',
};

export interface IClientSaveProps {
  useFormClient: UseFormReturn<IClientFormProps>;
  isPendingSaveClient: boolean;
  allClientTypes: ICatalogValueProps[] | undefined;
  allIdentificationTypes: ICatalogValueProps[] | undefined;
  onSubmitCreateClients: () => void;
}

export const useCreateClient = (): IClientSaveProps => {
  const { userData } = useAppState();
  const useFormClient = useForm<IClientFormProps>({
    defaultValues: defaultCLientFormValues,
  });

  const { data: allClientTypes, isPending: isPendingAllClientTypes } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  });

  const { data: allIdentificationTypes, isPending: isPendingAllIdentificationTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE },
      serviceOptions: { showAlertMessage: false },
    });

  const { mutateAsync: mutateSaveClient, isPending: isPendingSaveClient } =
    useMutationSaveClientValue({});

  const handleSubmitCreateClients = async () => {
    const formData: IClientFormProps = useFormClient?.getValues();

    const newCliendData: IClientPayloadProps = {
      // transmitterId: Number(userData?.defaultTrasnmiterId),
      transmitterId: 1,
      clientTypeCode: formData?.clientTypeCode || '',
      identificationTypeCode: formData?.identificationTypeCode || '',
      identityNumber: formData?.identificationNumber || '',
      name: formData?.fullName || '',
      email: formData?.email || '',
      mobilePhone: formData?.mobilePhone || '',
      completeAddress: formData?.completeAddress || '',
    };

    mutateSaveClient({
      payload: newCliendData,
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitCreateClients = useFormClient.handleSubmit(handleSubmitCreateClients);

  return {
    allClientTypes,
    allIdentificationTypes,
    useFormClient,
    isPendingSaveClient,
    onSubmitCreateClients,
  };
};
