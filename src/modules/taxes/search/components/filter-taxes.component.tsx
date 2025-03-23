import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { ITaxFilterDataProps, ITaxProps } from '@core/tax/tax.interface.domain';
import { UseFormReturn } from 'react-hook-form';
import { useEffect } from 'react';

export interface ITaxFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterTaxes: (page?: number) => Promise<void>;
  onCleanFilterTaxes: () => Promise<void>;
  allTaxes: ITaxProps[] | undefined;
  useFormFilterTaxes: UseFormReturn<ITaxFilterDataProps>;
}

export const FilterTaxesComponent = ({
  visible,
  onHide,
  onSubmitFilterTaxes,
  onCleanFilterTaxes,
  allTaxes,
  useFormFilterTaxes,
}: ITaxFilterProps) => {
  const { data: allCatalogs } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.TAX_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  });
  const { setValue, watch } = useFormFilterTaxes;

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterTaxes}
      onClean={onCleanFilterTaxes}
    >
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Tipo de impuesto:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allCatalogs,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('typeCode', data?.value);
          },
          value: watch('typeCode'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('code', data?.target?.value);
          },
          value: watch('code'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Valor del impuesto',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allTaxes,
          optionLabel: 'value',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('value', data?.value);
          },
          value: watch('value'),
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Código del valor del impuesto',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allTaxes,
          optionLabel: 'codePercentage',
          optionValue: 'codePercentage',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('codePercentage', data?.value);
          },
          value: watch('codePercentage'),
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
          ],
          optionLabel: 'name',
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
