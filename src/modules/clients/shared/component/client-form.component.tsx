import { useEffect } from 'react';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useClient } from '../../create/hooks/use-client.hook';
import { UseFormReturn } from 'react-hook-form';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';

export const ClientFormComponent = ({
  useFormClient,
  defaultValues,
}: {
  useFormClient: UseFormReturn<any>;
  defaultValues?: any;
}) => {
  const { setValue, watch } = useFormClient;
  const { allClientType, allIdentityType, isPendingAllClientsType } = useClient();
  const { data: allCatalogs, isPending: isPendingAllClientType } = useQueryGetCatalogueByCode({
    queryKey: 'clientType',
    payload: {
      catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE,
    },
    serviceOptions: {
      showAlertMessage: false,
    },
  });
  const { data: allIdentification, isPending: isPendingAllIdentificationType } =
    useQueryGetCatalogueByCode({
      queryKey: 'identificationQuery',
      payload: {
        catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

  useEffect(() => {
    if (defaultValues && !isPendingAllClientsType) {
      useFormClient.reset({
        clientTypeCode: {
          clientTypeId: defaultValues?.clientValue?.clientTypeId,
          ...defaultValues?.clientValue?.clientType,
        },
        identificationTypeCode: {
          identificationTypeCode: defaultValues?.clientValue?.identificationTypeCode,
          ...defaultValues?.clientValue?.identificationType,
        },
        rucNumber: defaultValues?.clientValue?.rucNumber,
        name: defaultValues?.clientValue?.name,
        email: defaultValues?.clientValue?.email,
        mobilePhone: defaultValues?.clientValue?.mobilePhone,
        completeAddress: defaultValues?.clientValue?.completeAddress,
      });
    }
  }, [defaultValues?.isPendingAllClientsType, isPendingAllClientsType]);

  return (
    <div className="grid-row-columns">
      <SelectOptionInputComponent
        titleTextComponentProps={{ text: 'Tipo de cliente: *' }}
        inputDataComponentProps={{
          options: allCatalogs || [],
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'seleccionar',
          onChange: (data) => {
            setValue('clientTypeCode', data?.value);
          },
          value: watch('clientTypeCode'),
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{ text: 'Tipo de identificación: *' }}
        inputDataComponentProps={{
          options: allIdentification,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'seleccionar',
          onChange: (data) => {
            setValue('identificationTypeCode', data?.value);
          },
          value: watch('identificationTypeCode'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Identificación: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 1781234567001',
          onChange: (event) => {
            setValue('rucNumber', event?.target?.value);
          },
          value: watch('rucNumber'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre de cliente: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: John Doe',
          onChange: (event) => {
            setValue('name', event?.target?.value);
          },
          value: watch('name'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Correo electrónico: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: jdoe@gmail.com',
          onChange: (event) => {
            setValue('email', event?.target?.value);
          },
          value: watch('email'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Teléfono: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 022697256',
          onChange: (event) => {
            setValue('mobilePhone', event?.target?.value);
          },
          value: watch('mobilePhone'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Dirección: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Av. Maldonado km 11.5',
          onChange: (event) => {
            setValue('completeAddress', event?.target?.value);
          },
          value: watch('completeAddress'),
        }}
      />
    </div>
  );
};
