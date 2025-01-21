import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { IClientsFilterDataProps } from '@core/client/client-value.interface.domain';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';

export interface IClientsFilterProps {
  visible: boolean;
  useFormFilterClients: UseFormReturn<IClientsFilterDataProps>;
  allClientTypes: ICatalogValueProps[] | undefined;
  onHide: () => void;
  onSubmitFilterClients: (page?: number) => Promise<void>;
  onCleanFilterClients: () => Promise<void>;
}

export const FilterClientsComponent = ({
  visible,
  useFormFilterClients,
  allClientTypes,
  onHide,
  onSubmitFilterClients,
  onCleanFilterClients,
}: IClientsFilterProps) => {
  const { setValue, watch } = useFormFilterClients;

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
          options: allClientTypes || [],
          optionLabel: 'name',
          optionValue: 'code',
          useOptionAsValue: false,
          placeholder: 'Seleccionar',
          onChange: (data) => {
            setValue('clientTypeCode', data?.value);
          },
          value: watch('clientTypeCode'),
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
            setValue('identityNumber', event?.target?.value);
          },
          value: watch('identityNumber') || '',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre:',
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
          value: watch('name') || '',
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Estado',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: [
            { name: 'Activo', value: '1' },
            { name: 'Inactivo', value: '0' },
            { name: 'Todos', value: '' },
          ],
          optionLabel: 'name',
          optionValue: 'value',
          useOptionAsValue: false,
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('status', data?.value);
          },
          value: watch('status'),
        }}
      />
    </MainFilterComponent>
  );
};
