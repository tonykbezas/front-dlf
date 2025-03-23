import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { ITaxProps } from '@core/tax/tax.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';

export interface ITaxEditValues {
  tax: ITaxProps | undefined;
  isPendingTax: boolean;
}

export const TaxSharedContainer = ({
  useFormTax,
  defaultValues,
}: {
  useFormTax: UseFormReturn<any>;
  defaultValues?: ITaxEditValues;
}) => {
  const { setValue, watch, register } = useFormTax;
  const { data: allCatalogsTaxType, isPending: isPendingAllCatalogsValueTaxType } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.TAX_TYPE_CODE },
      serviceOptions: { showAlertMessage: false },
    });
  useEffect(() => {
    if (defaultValues && !isPendingAllCatalogsValueTaxType) {
      useFormTax.reset({ typeCode: defaultValues?.tax?.type?.code, ...defaultValues.tax });
    }
  }, [defaultValues?.isPendingTax, isPendingAllCatalogsValueTaxType]);
  return (
    <div className="grid-row-columns">
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Tipo de impuesto:*',
        }}
        inputDataComponentProps={{
          options: allCatalogsTaxType,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            console.log({ allCatalogsTaxType });
            setValue('typeCode', data?.value);
          },
          value: watch('typeCode'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre del impuesto: *',
        }}
        inputDataComponentProps={{
          ...register('name'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código: *',
        }}
        inputDataComponentProps={{
          ...register('code'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Valor del impuesto: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Impuesto a la renta',
          onChange: (data) => {
            setValue('value', data?.target?.value);
          },
          value: watch('value'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código del valor del impuesto: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('codePercentage', data?.target?.value);
          },
          value: watch('codePercentage'),
        }}
      />
    </div>
  );
};
