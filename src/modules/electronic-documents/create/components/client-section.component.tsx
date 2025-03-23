import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { IClientValueProps } from '@core/client/client-value.interface.domain';
import AsyncSelectOptionSearchComponent from '@molecules/data-inputs/async-select-option-search.component';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import SwitchInputComponent from '@molecules/data-inputs/switch-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { IElectronicDocumentFormDataProps } from '../hooks/use-bill-document.hook';
// import { IClientTaxDocumentFormDataProps } from '../hooks/use-client-tax-document.hook';

const optionsList = [
  {
    id: 1,
    name: 'Ab',
  },
  {
    id: 2,
    name: 'Bc ',
  },
  {
    id: 3,
    name: 'Cd',
  },
  {
    id: 4,
    name: 'De',
  },
  {
    id: 5,
    name: 'ef',
  },
  {
    id: 6,
    name: 'fgh',
  },
];

const ClientSectionComponent = ({
  isWebPlatform,
  allClientTypes = [],
  allIdentification = [],
  useFormBillDocument,
  // useFormClientTaxDocument,
  allClientesByNameOrIdentification,
  isPendingAllClientesByNameOrIdentification,
  clientSelected,
  isNewClient,
  setIsNewClient,
  // clearClienttaxDocumentForm,
  setClientSelected,
  searchClienteByText,
}: {
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;
  isWebPlatform: boolean;
  allClientTypes: ICatalogValueProps[] | undefined;
  allIdentification: ICatalogValueProps[] | undefined;
  useFormBillDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  // useFormClientTaxDocument: UseFormReturn<IClientTaxDocumentFormDataProps>;
  clientSelected: IClientValueProps | undefined;
  isNewClient: boolean;
  setIsNewClient: Dispatch<SetStateAction<boolean>>;
  // clearClienttaxDocumentForm: () => void;
  setClientSelected: Dispatch<SetStateAction<IClientValueProps | undefined>>;
  searchClienteByText: (searchClienteText: string) => void;
}): JSX.Element => {
  const {
    setValue,
    watch,
    formState: { errors },
    clearErrors,
  } = useFormBillDocument;

  // const {
  //   setValue: setValueClient,
  //   watch: watchClient,
  //   formState: { errors: errorsClient },
  // } = useFormClientTaxDocument;

  useEffect(() => {
    console.log({errors});
  }, [errors]);

  return (
    <div className={isWebPlatform ? 'panel-container' : 'flex flex-col px-6 py-4 gap-4'}>
      <div
        className={
          isWebPlatform
            ? 'grid-row-columns'
            : isNewClient
              ? 'grid grid-cols-2 gap-4'
              : 'flex flex-col gap-4'
        }
      >
        <SwitchInputComponent
          componentContainerProps={{
            className: `${isWebPlatform ? '' : 'min-w-full'}`,
          }}
          titleTextComponentProps={{
            text: 'Nuevo cliente:',
          }}
          inputDataComponentProps={{
            switchComponentProps: {
              checked: isNewClient,
              onChange: (data) => {
                if (data?.value) {
                  setValue('searchedClientData', undefined);
                  setClientSelected(undefined);
                  clearErrors('searchedClientData');
                } else {
                  // clearClienttaxDocumentForm();
                }
                setIsNewClient(data?.value);
              },
            },
          }}
        />
        {!isNewClient && (
          <AsyncSelectOptionSearchComponent
            defaultValue={clientSelected}
            selectOptionInputComponentProps={{
              errorComponentProps: { text: errors?.searchedClientData?.message },
              titleTextComponentProps: {
                text: 'Buscar y seleccionar cliente: *',
              },
              inputDataComponentProps: {
                placeholder: 'Identificación o nombre',
                options: allClientesByNameOrIdentification?.map((item) => ({
                  ...item,
                  label: item.identityNumber + ' - ' + item.name,
                })),
                optionLabel: 'label',
                onChange: (data) => {
                  if (data?.value?.clientId) {
                    setValue('searchedClientData', data?.value);
                    setClientSelected(data?.value);
                    clearErrors('searchedClientData');
                  }
                  if (data?.value === undefined) {
                    setClientSelected(undefined);
                    setValue('searchedClientData', undefined);
                  }
                },
              },
              componentContainerProps: {
                className: `${isWebPlatform ? 'w-full max-w-md flex flex-col gap-1' : 'min-w-full'}`,
              },
            }}
            loading={isPendingAllClientesByNameOrIdentification}
            asyncSearchFunction={(eventData) => searchClienteByText(eventData?.value || '')}
          />
        )}
        {isNewClient && (
          <SwitchInputComponent
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Guardar cliente:',
            }}
            inputDataComponentProps={{
              switchComponentProps: {
                checked: watch('saveNewClient'),
                onChange: (data) => {
                  setValue('saveNewClient', data?.value);
                },
              },
            }}
          />
        )}
      </div>

      {!isNewClient && (
        <div className={isWebPlatform ? 'grid-row-columns' : 'flex flex-col gap-4'}>
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Tipo de identificación: *',
            }}
            descriptionTextComponentProps={{
              text: clientSelected?.identificationType?.name || '-',
            }}
          />
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Identificación: *',
            }}
            descriptionTextComponentProps={{
              text: clientSelected?.identityNumber || '-',
            }}
          />
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Nombre y apellido: *',
            }}
            descriptionTextComponentProps={{
              text: clientSelected?.name || '-',
            }}
          />
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Teléfono: *',
            }}
            descriptionTextComponentProps={{
              text:
                clientSelected?.contact[0]?.conventionalPhone ||
                clientSelected?.contact[0]?.mobilePhone ||
                '-',
            }}
          />
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Correo electrónico: *',
            }}
            descriptionTextComponentProps={{
              text: clientSelected?.contact[0]?.email || '-',
            }}
          />
          <TitleDescriptionComponent
            titleDescriptionContainerProps={{ className: isWebPlatform ? undefined : '' }}
            titleTextComponentProps={{
              text: 'Dirección: *',
            }}
            descriptionTextComponentProps={{
              text: clientSelected?.contact[0]?.location?.completeAddress || '-',
            }}
          />
        </div>
      )}

      {isNewClient && (
        <div className={isWebPlatform ? 'grid-row-columns' : 'flex flex-col gap-4'}>
          <SelectOptionInputComponent
            errorComponentProps={{ text: errors?.clientType?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{ text: 'Tipo de cliente: *' }}
            inputDataComponentProps={{
              options: allClientTypes,
              optionLabel: 'name',
              placeholder: 'seleccionar',
              onChange: (data) => {
                setValue('clientType', data?.value);
              },
              value: watch('clientType') || null,
            }}
          />
          <SelectOptionInputComponent
            errorComponentProps={{ text: errors?.identificationType?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{ text: 'Tipo de identificación: *' }}
            inputDataComponentProps={{
              options: allIdentification,
              optionLabel: 'name',
              placeholder: 'seleccionar',
              onChange: (data) => {
                setValue('identificationType', data?.value);
              },
              value: watch('identificationType') || null,
            }}
          />
          <TextInputComponent
            errorComponentProps={{ text: errors?.identification?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Identificación:',
            }}
            inputDataComponentProps={{
              placeholder: 'Ej.: 1781234567001',
              onChange: (data) => {
                setValue('identification', data?.target?.value);
              },
              value: watch('identification') || '',
            }}
          />
          <TextInputComponent
            errorComponentProps={{ text: errors?.fullName?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Nombre y apellido:',
            }}
            inputDataComponentProps={{
              placeholder: 'Ej.: Deleyf System',
              onChange: (data) => {
                setValue('fullName', data?.target?.value);
              },
              value: watch('fullName') || '',
            }}
          />
          <TextInputComponent
            errorComponentProps={{ text: errors?.phoneNumber?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Teléfono:',
            }}
            inputDataComponentProps={{
              placeholder: 'Ej.: 0991234567',
              onChange: (data) => {
                setValue('phoneNumber', data?.target?.value);
              },
              value: watch('phoneNumber') || '',
            }}
          />
          <TextInputComponent
            errorComponentProps={{ text: errors?.email?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Correo electrónico:',
            }}
            inputDataComponentProps={{
              placeholder: 'Ej.: deleyf.info@gmail.com',
              onChange: (data) => {
                setValue('email', data?.target?.value);
              },
              value: watch('email') || '',
            }}
          />
          <TextInputComponent
            errorComponentProps={{ text: errors?.address?.message }}
            componentContainerProps={{
              className: `${isWebPlatform ? '' : 'min-w-full'}`,
            }}
            titleTextComponentProps={{
              text: 'Dirección:',
            }}
            inputDataComponentProps={{
              placeholder: 'Ej.: OE3-001, Calle 1 y Calle A, Esq.',
              onChange: (data) => {
                setValue('address', data?.target?.value);
              },
              value: watch('address') || '',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ClientSectionComponent;
