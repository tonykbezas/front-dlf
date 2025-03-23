import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { IEmissionPointFilterDataProps } from '@core/emission-point/emission-point.interface.domain';
import { UseFormReturn } from 'react-hook-form';
import { useEffect } from 'react';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';

export interface IEmissionPointFilterProps {
  allEstablishments: IEstablishmentProps[] | undefined;
  useFormFilterEmissionPoints: UseFormReturn<IEmissionPointFilterDataProps>;
  visible: boolean;
  onHide: () => void;
  onSubmitFilterEmissionPoints: (page?: number) => Promise<void>;
  onCleanFilterEmissionPoints: () => Promise<void>;
}

export const FilterEmissionPointsComponent = ({
  allEstablishments,
  useFormFilterEmissionPoints,
  visible,
  onHide,
  onSubmitFilterEmissionPoints,
  onCleanFilterEmissionPoints,
}: IEmissionPointFilterProps) => {
  /* const { data: allCatalogs } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.EMISSION_POINT_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  }); */
  const { setValue, watch } = useFormFilterEmissionPoints;
  useEffect(() => {
    setValue('status', '1');
  }, []);

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterEmissionPoints}
      onClean={onCleanFilterEmissionPoints}
    >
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
          text: 'Establecimiento:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: (allEstablishments || []) as any,
          optionLabel: 'name',
          optionValue: 'establishmentId',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('establishmentId', data?.value);
          },
          value: watch('establishmentId'),
          filter: true,
          emptyFilterMessage: 'No se encontraron resultados',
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
