import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { ITransmitterFilterDataProps } from '@core/transmitter/transmitter.interface.domain';
import { useEffect } from 'react';

export interface IEstablishmentFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterTransmitter: (page?: number) => Promise<void>;
  onCleanFilterTransmitter: () => Promise<void>;
  allTransmitter: any[] | undefined;
  useFormFilterTransmitter: UseFormReturn<ITransmitterFilterDataProps>;
}

export const TransmitterFilterComponent = ({
  visible,
  onHide,
  onSubmitFilterTransmitter,
  onCleanFilterTransmitter,
  allTransmitter,
  useFormFilterTransmitter,
}: IEstablishmentFilterProps) => {
  // const { data: allCatalogs } = useQueryGetCatalogueByCode({ payload: { catalogTypeCode: CatalogTypeCodes.TAX_TYPE_CODE } });
  const { setValue, watch } = useFormFilterTransmitter;
  useEffect(() => {
    setValue('status', '1');
  }, []);
  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterTransmitter}
      onClean={onCleanFilterTransmitter}
    >
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Razón social:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('businessName', data?.target?.value);
          },
          value: watch('businessName'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'RUC:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('rucNumber', data?.target?.value);
          },
          value: watch('rucNumber'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre comercial:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('tradename', data?.target?.value);
          },
          value: watch('tradename'),
          placeholder: 'Ej.: IMP001',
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
