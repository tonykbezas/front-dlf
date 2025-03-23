import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { IProductPayload, IProductProps } from '@core/product/product.interface.domain';
import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useQueryGetAllTaxes } from '@core/tax/use-queries.hook.application';
import TitleDescriptionComponent from '@molecules/textset/title-description.component';
import TextComponent from '@atoms/texts/text.component';
import { Chip } from 'primereact/chip';
import { calculateWithTaxAdapter } from '@utils/adapters/number-value.adapter';

export interface IProductEditValues {
  product: IProductProps | undefined;
  isPendingProduct: boolean;
}

export const ProductSharedContainer = ({
  useFormProduct,
  defaultValues,
}: {
  useFormProduct: UseFormReturn<IProductPayload | any>;
  defaultValues?: any;
}) => {
  const { setValue, watch, register } = useFormProduct;
  const { data: productType, isPending: isPendingProductTypes } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.PORDUCT_TYPE_CODE },
  });
  const { data: allTaxes } = useQueryGetAllTaxes({});
  useEffect(() => {
    if (defaultValues && !isPendingProductTypes) {
      useFormProduct.reset({
        ...defaultValues.product,
        productTypeCode: defaultValues?.product?.type?.code,
        primaryTax: {
          code: defaultValues?.product?.productTax[0]?.tax?.code,
          taxTypeCode: defaultValues?.product?.productTax[0]?.tax?.type?.code,
          value: defaultValues?.product?.productTax[0]?.tax?.value,
        },
      });
    }
  }, [defaultValues?.isPendingProduct, isPendingProductTypes]);
  return (
    <div className="grid-row-columns">
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Tipo:',
        }}
        inputDataComponentProps={{
          options: productType,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            console.log({ data });
            setValue('productTypeCode', data?.value);
          },
          value: watch('productTypeCode'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código: *',
        }}
        inputDataComponentProps={{
          ...register('code'),
          placeholder: 'Ej.: IMP001',
          onChange: (data) => {
            setValue('code', data?.target?.value);
          },
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre:*',
        }}
        inputDataComponentProps={{
          ...register('name'),
          placeholder: 'Ej.: IMP001',
          onChange: (data) => {
            setValue('name', data?.target?.value);
          },
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Descripción: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: Impuesto a la renta',
          onChange: (data) => {
            setValue('description', data?.target?.value);
          },
          value: watch('description'),
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Impuesto:*',
        }}
        inputDataComponentProps={{
          options: allTaxes,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            const selectedTax = allTaxes?.find((tax) => tax.code === data?.value);
            setValue('primaryTax.code', data?.value);
            setValue('primaryTax.taxTypeCode', selectedTax?.type?.code);
            setValue('primaryTax.value', selectedTax?.value);
          },
          value: watch('primaryTax.code'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Precio unitario: *',
        }}
        inputDataComponentProps={{
          placeholder: 'Ej.: 15%',
          onChange: (data) => {
            setValue('value', +data?.target?.value === undefined ? 0.0 : +data?.target?.value);
          },
          value: String(watch('value') ? watch('value') : 0),
        }}
      />
      <TitleDescriptionComponent
        titleTextComponentProps={{
          text: 'Valor impuestos:',
        }}
        descriptionTextComponentProps={{
          text: String(watch('primaryTax.value') ? watch('primaryTax.value') : 0),
        }}
      />
      <TitleDescriptionComponent
        titleTextComponentProps={{
          text: 'Precio final con impuestos:',
        }}
        descriptionTextComponentProps={{
          text: String(
            calculateWithTaxAdapter({
              value: watch('value') ? watch('value') : 0,
              percentage: watch('primaryTax.value') ? watch('primaryTax.value') : 0,
            }),
          ),
        }}
      />
      {defaultValues && (
        <div className="grid-column flex flex-col gap-1">
          <TextComponent
            text={'Estado actual:'}
            textType={'label'}
            textProps={{ className: 'font-bold' }}
          />
          <Chip
            label={watch('status') === '1' ? 'Activo' : 'Inactivo'}
            className={watch('status') === '1' ? 'p-chip-active' : 'p-chip-inactive'}
          />
        </div>
      )}
    </div>
  );
};
