import { IEmissionPointProps } from '@core/emission-point/emission-point.interface.domain';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export interface IEmissionPointEditValues {
  emissionPoint: IEmissionPointProps | undefined;
  isPendingEmissionPoint: boolean;
}

export const EmissionPointFormComponent = ({
  useFormEmissionPoint,
  allEstablishments,
}: {
  useFormEmissionPoint: UseFormReturn<any>;
  allEstablishments: IEstablishmentProps[] | undefined;
}) => {
  useEffect(() => {
    console.log({ allEstablishments });
  }, [allEstablishments]);
  const { setValue, watch, register } = useFormEmissionPoint;

  return (
    <div className="flex flex-wrap w-full gap-4">
      <SelectOptionInputComponent
        componentContainerProps={{ className: 'w-full lg:w-1/3 xl:w-1/4' }}
        titleTextComponentProps={{
          text: 'Establecimiento:',
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: (allEstablishments || []) as any,
          optionLabel: 'name',
          optionValue: 'establishmentId',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('establishmentId', data?.value, { shouldDirty: true });
          },
          value: watch('establishmentId'),
          filter: true,
          emptyFilterMessage: 'No se encontraron resultados',
          emptyMessage: 'No se encontraron resultados',
        }}
      />
      <TextInputComponent
        componentContainerProps={{ className: 'w-full lg:w-1/3 xl:w-1/4' }}
        titleTextComponentProps={{
          text: 'Código de punto de emisión: *',
        }}
        inputDataComponentProps={{
          ...register('code'),
          placeholder: 'Ej.: IMP001',
        }}
      />
    </div>
  );
};
