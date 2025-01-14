import {
  ICatalogFilterDataProps,
  ICatalogValueProps,
} from '@core/catalog-value/catalogue-value.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import React, { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export interface ICatalogValueFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterCatalogsValue: (page?: number) => Promise<void>;
  onCleanFilterCatalogsValue: () => Promise<void>;
  // allCatalogsType: ICatalogValueProps[] | undefined;
  useFormFilterCatalogsValue: UseFormReturn<ICatalogFilterDataProps>;
}

export const FilterCatalogsComponent = ({
  visible,
  onHide,
  onSubmitFilterCatalogsValue,
  onCleanFilterCatalogsValue,
  // allCatalogsType,
  useFormFilterCatalogsValue,
}: ICatalogValueFilterProps) => {
  const { setValue, watch } = useFormFilterCatalogsValue;
  useEffect(() => {
    setValue('status', '1');
  }, []);
  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterCatalogsValue}
      onClean={onCleanFilterCatalogsValue}
    >
      <>
        {/* <SelectOptionInputComponent
          titleTextComponentProps={{
            text: 'Catálogo tipo:',
          }}
          inputDataComponentProps={{
            options: allCatalogsType,
            optionLabel: 'name',
            placeholder: 'Seleccionar...',
            onChange: (data) => {
              setValue('catalogueTypeCode', data?.value);
            },
            value: watch('catalogueTypeCode'),
          }}
        /> */}
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Catálogo tipo:',
            textProps: {
              className: 'font-medium'
            }
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: TPM',
            onChange: (data) => {
              setValue('catalogueTypeCode', data?.target?.value);
            },
            value: watch('catalogueTypeCode'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Código:',
            textProps: {
              className: 'font-medium'
            }
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: TPM',
            onChange: (data) => {
              setValue('code', data?.target?.value);
            },
            value: watch('code'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Nombre:',
            textProps: {
              className: 'font-medium'
            }
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: Tipo de Iva',
            onChange: (data) => {
              setValue('name', data?.target?.value);
            },
            value: watch('name'),
          }}
        />
        <SelectOptionInputComponent
          titleTextComponentProps={{
            text: 'Estado',
            textProps: {
              className: 'font-medium'
            }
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
      </>
    </MainFilterComponent>
  );
};
