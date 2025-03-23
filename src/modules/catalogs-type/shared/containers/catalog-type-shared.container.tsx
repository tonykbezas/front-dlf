import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export const CatalogTypeSharedContainer = ({
  useFormCatalog,
  defaultValues,
}: {
  useFormCatalog: UseFormReturn<any>;
  defaultValues?: any;
}) => {
  const { setValue, watch } = useFormCatalog;

  useEffect(() => {
    if (defaultValues) {
      useFormCatalog.reset({
        ...defaultValues.catalogType,
      });
    }
  }, [defaultValues?.isPendingCatalogType, defaultValues?.catalogType]);
  return (
    <>
      <div className="grid-row-columns">
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Nombre:*',
          }}
          inputDataComponentProps={{
            placeholder: 'Ej.: 1781234567001',
            onChange: (data) => {
              setValue('name', data?.target?.value);
            },
            value: watch('name'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Código:*',
          }}
          inputDataComponentProps={{
            placeholder: 'Ej.: 1781234567001',
            onChange: (data) => {
              setValue('code', data?.target?.value);
            },
            value: watch('code'),
          }}
        />
        <TextInputComponent
          titleTextComponentProps={{
            text: 'Descripción:*',
          }}
          inputDataComponentProps={{
            placeholder: 'Ej.: 1781234567001',
            onChange: (data) => {
              setValue('description', data?.target?.value);
            },
            value: watch('description'),
          }}
        />
      </div>
    </>
  );
};
