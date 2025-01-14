import { ICatalogTypeFilterDataProps } from '@core/catalog-type/catalogue-type.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export interface ICatalogTypeFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterCatalogsType: (page?: number) => Promise<void>;
  onCleanFilterCatalogsType: () => Promise<void>;
  useFormFilterCatalogsType: UseFormReturn<ICatalogTypeFilterDataProps>;
}

export const FilterCatalogsTypeComponent = ({
  visible,
  onHide,
  onSubmitFilterCatalogsType,
  onCleanFilterCatalogsType,
  useFormFilterCatalogsType,
}: ICatalogTypeFilterProps) => {
  const { setValue, watch } = useFormFilterCatalogsType;

  useEffect(() => {
    setValue('status', '1');
  }, []);

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterCatalogsType}
      onClean={onCleanFilterCatalogsType}
    >
      <>
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Nombre:',
            textProps: {
              className: 'font-medium'
            }
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: Tipo factura Emision',
            onChange: (data) => {
              setValue('name', data?.target?.value);
            },
            value: watch('name'),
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
            placeholder: 'Ej.: TPF-ED',
            onChange: (data) => {
              setValue('code', data?.target?.value);
            },
            value: watch('code'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Descripción:',
            textProps: {
              className: 'font-medium'
            }
          }}
          onlyInput={true}
          inputDataComponentProps={{
            placeholder: 'Ej.: Tipos de facturas',
            onChange: (data) => {
              setValue('description', data?.target?.value);
            },
            value: watch('description'),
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
