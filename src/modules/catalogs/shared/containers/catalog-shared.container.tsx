import { useEffect } from 'react';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { useCatalog } from '../../create/hooks/use-catalog.hook';

export const CatalogSharedContainer = ({
  useFormCatalog,
  defaultValues,
}: {
  useFormCatalog: UseFormReturn<any>;
  defaultValues?: any;
}) => {
  const { setValue, watch } = useFormCatalog;
  const { allCatalogsType, isPendingAllCatalogsType } = useCatalog();

  useEffect(() => {
    if (defaultValues && !isPendingAllCatalogsType) {
      const lol = {
        catalogueTypeCode: {
          catalogueTypeId: defaultValues?.catalogValue?.catalogueTypeId,
          ...defaultValues?.catalogValue?.catalogueType,
        },
        name: defaultValues?.catalogValue?.name,
        code: defaultValues?.catalogValue?.code,
        description: defaultValues?.catalogValue?.description,
      };
      console.log({ lol });
      useFormCatalog.reset({
        catalogueTypeCode: {
          catalogueTypeId: defaultValues?.catalogValue?.catalogueTypeId,
          ...defaultValues?.catalogValue?.catalogueType,
        },
        name: defaultValues?.catalogValue?.name,
        code: defaultValues?.catalogValue?.code,
        description: defaultValues?.catalogValue?.description,
      });
    }
  }, [defaultValues?.isPendingCatalogValue, isPendingAllCatalogsType]);

  return (
    <div className="flex flex-wrap w-full gap-4">
      <SelectOptionInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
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
      />
      <TextInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Nombre:*',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Servicio IVA',
          onChange: (data) => {
            setValue('name', data?.target?.value);
          },
          value: watch('name'),
        }}
      />
      <TextInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Código:*',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: TPM-CAS',
          onChange: (data) => {
            setValue('code', data?.target?.value);
          },
          value: watch('code'),
        }}
      />
      <TextInputComponent
        componentContainerProps={{ className: "w-full lg:w-1/3 xl:w-1/4" }}
        titleTextComponentProps={{
          text: 'Descripción:',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Tipo de servicio IVA',
          onChange: (data) => {
            setValue('description', data?.target?.value);
          },
          value: watch('description'),
        }}
      />
    </div>
  );
};
