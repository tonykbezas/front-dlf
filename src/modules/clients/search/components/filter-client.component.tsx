import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { IClientValueProps } from '@core/client/client-value.interface.domain';
import { UseFormReturn } from 'react-hook-form';
import { useEffect } from 'react';

export interface IClientFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  onCleanFilterClients: () => Promise<void>;
  allClients: IClientValueProps[] | undefined;
  useFormFilterClients: UseFormReturn<any>;
}

export const FilterClientsComponent = ({
  visible,
  onHide,
  onSubmitFilterClients,
  onCleanFilterClients,
  allClients,
  useFormFilterClients,
}: IClientFilterProps) => {
  
  const { data: allClientCatalogs } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE},
    serviceOptions: { showAlertMessage: false },
  });
  const { data: allIdentificationCatalogs } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE},
    serviceOptions: { showAlertMessage: false },
  });
  const { setValue, watch } = useFormFilterClients;
  useEffect(() => {
    setValue('status', '1');
  }, []);

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterClients}
      onClean={onCleanFilterClients}
    >
      <SelectOptionInputComponent
          titleTextComponentProps={{
            text: 'Tipo de cliente',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            options: allClientCatalogs,
            optionLabel: 'name',
            placeholder: 'Seleccionar',
            onChange: (data) => {
              setValue('clientTypeCode', data?.value);
            },
            value: watch('clientTypeCode'),
          }}
        />
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: 'Tipo de identificación',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            options: allIdentificationCatalogs,
            optionLabel: 'name',
            placeholder: 'Seleccionar',
            onChange: (data) => {
              setValue('identificationTypeCode', data?.value);
            },
            value: watch('identificationTypeCode'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Identificación:',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: 1717012564',
            onChange: (event) => {
              setValue('rucNumber', event?.target?.value);
            },
            value: watch('rucNumber'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Nombre de cliente:',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: Juan Diaz',
            onChange: (event) => {
              setValue('name', event?.target?.value);
            },
            value: watch('name'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Correo electrónico:',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: aespinoza@deleyf.com',
            onChange: (event) => {
              setValue('email', event?.target?.value);
            },
            value: watch('email'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Teléfono:',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: 0995624410',
            onChange: (event) => {
              setValue('mobilePhone', event?.target?.value);
            },
            value: watch('mobilePhone'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Dirección:',
            textProps: {
              className: 'font-medium',
            },
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: los cerezos y Veintimilla',
            onChange: (event) => {
              setValue('completeAddress', event?.target?.value);
            },
            value: watch('completeAddress'),
          }}
        />
    </MainFilterComponent>
  );
};
