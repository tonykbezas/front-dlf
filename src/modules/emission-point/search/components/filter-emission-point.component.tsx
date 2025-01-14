import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import {
  IEmissionPointFilterDataProps,
  IEmissionPointProps,
} from '@core/emission-point/emissionpoint.interface.domain';
import { UseFormReturn } from 'react-hook-form';
import { useEffect } from 'react';
import { useQueryGetAllEstablishmentsByTransmitterId } from '@core/establishment/use-queries.hook.application';

export interface IEmissionPointFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterEmissionPoints: (page?: number) => Promise<void>;
  onCleanFilterEmissionPoints: () => Promise<void>;
  allEmissionPoints: IEmissionPointProps[] | undefined;
  useFormFilterEmissionPoints: UseFormReturn<IEmissionPointFilterDataProps>;
}

export const FilterEmissionPointsComponent = ({
  visible,
  onHide,
  onSubmitFilterEmissionPoints,
  onCleanFilterEmissionPoints,
  allEmissionPoints,
  useFormFilterEmissionPoints,
}: IEmissionPointFilterProps) => {
  /* const { data: allCatalogs } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.EMISSION_POINT_TYPE_CODE },
    serviceOptions: { showAlertMessage: false },
  }); */
  const { data: allEstablishments } = useQueryGetAllEstablishmentsByTransmitterId({
    payload: {transmitterId: '6'},
    serviceOptions: { showAlertMessage: false },
  });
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
