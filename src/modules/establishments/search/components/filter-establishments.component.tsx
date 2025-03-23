import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { IEstablishmentFilterDataProps } from '@core/establishment/establishment.interface.domain';

export interface IEstablishmentFilterProps{
  visible: boolean;
  onHide: () => void;
  onSubmitFilterEstablishments: (page?: number) => Promise<void>;
  onCleanFilterEstablishments: () => Promise<void>;
  allEmissors: any[] | undefined;
  useFormFilterEstablishments: UseFormReturn<IEstablishmentFilterDataProps>;
}

export const FilterEstablishmentComponent = ({
  visible,
  onHide,
  onSubmitFilterEstablishments,
  onCleanFilterEstablishments,
  allEmissors,
  useFormFilterEstablishments,
}: IEstablishmentFilterProps) => {
  const { data: allCatalogs } = useQueryGetCatalogueByCode({payload: {catalogTypeCode: CatalogTypeCodes.TAX_TYPE_CODE}});
  const { setValue, watch } = useFormFilterEstablishments;
  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterEstablishments}
      onClean={onCleanFilterEstablishments}
    >
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código:',
          textProps: {
            className: 'font-medium'
          }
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
          text: 'Emisor',
          textProps: {
            className: 'font-medium'
          }
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allEmissors,
          optionLabel: 'value',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('transmitterId', data?.value);
          },
          value: watch('transmitterId'),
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
    </MainFilterComponent>
  );
};
