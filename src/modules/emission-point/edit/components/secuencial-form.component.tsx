import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { ISecuencialFormProps } from '../interface/secuencial-form.interface';
import CustomButtonComponent from '@atoms/buttons/custom-button.component';
import { useAppState } from '@contexts/app-state.context';
import { Dispatch, SetStateAction } from 'react';

export const SecuencialFormFormComponent = ({
  isSavingSecuencialData,
  useFormSecuencial,
  allElectronicDocumentTypes,
  setOpenSecuencialForm,
  onSubmitSaveEmissionPointsSecuencial,
}: {
  isSavingSecuencialData: boolean;
  useFormSecuencial: UseFormReturn<ISecuencialFormProps>;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  setOpenSecuencialForm: Dispatch<SetStateAction<boolean>>;
  onSubmitSaveEmissionPointsSecuencial: (e?: React.BaseSyntheticEvent) => Promise<void>;
}) => {
  const { platform } = useAppState();
  const { setValue, watch, register } = useFormSecuencial;

  return (
    <div className="flex flex-col">
      <div className="flex flex-col w-full gap-4 py-2">
        <SelectOptionInputComponent
          componentContainerProps={{ className: 'w-full' }}
          titleTextComponentProps={{
            text: 'Establecimiento:',
          }}
          onlyInput={true}
          inputDataComponentProps={{
            options: (allElectronicDocumentTypes || []) as any,
            optionLabel: 'name',
            optionValue: 'code',
            placeholder: 'Seleccionar...',
            onChange: (data) => {
              setValue('electronicDocumentTypeCode', data?.value, { shouldDirty: true });
            },
            value: watch('electronicDocumentTypeCode'),
            filter: true,
            emptyFilterMessage: 'No se encontraron resultados',
            emptyMessage: 'No se encontraron resultados',
          }}
        />
        <TextInputComponent
          componentContainerProps={{ className: 'w-full' }}
          titleTextComponentProps={{
            text: 'Código de punto de emisión: *',
          }}
          inputDataComponentProps={{
            ...register('secuential'),
            placeholder: 'Ej.: 000000001',
          }}
        />
      </div>

      <div
        className={
          (platform === 'web'
            ? 'flex items-center justify-end space-x-2 rtl:space-x-reverse'
            : 'w-full flex flex-col-reverse gap-4') + ' pt-6'
        }
      >
        <CustomButtonComponent
          buttonProps={{
            label: 'Cancelar',
            className: platform === 'web' ? undefined : 'w-full',
            outlined: true,
            disabled: isSavingSecuencialData,
            onClick: () => {
              setOpenSecuencialForm(false);
            },
          }}
        />
        <CustomButtonComponent
          buttonProps={{
            label: 'Guardar',
            className: platform === 'web' ? undefined : 'w-full',
            disabled: isSavingSecuencialData,
            onClick: onSubmitSaveEmissionPointsSecuencial,
          }}
        />
      </div>
    </div>
  );
};
