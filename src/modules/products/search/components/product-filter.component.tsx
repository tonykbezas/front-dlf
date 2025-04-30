import SelectOptionInputComponent from '@molecules/data-inputs/select-option-input.component';
import { MainFilterComponent } from '@organisms/filters/main-filter.component';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import TextInputComponent from '@molecules/data-inputs/text-input.component';
import { UseFormReturn } from 'react-hook-form';
import { IProductFilterDataProps } from '@core/product/product.interface.domain';
import { useQueryGetAllTaxes } from '@core/tax/use-queries.hook.application';
import { useEffect } from 'react';

export interface IProductFilterProps {
  visible: boolean;
  onHide: () => void;
  onSubmitFilterProduct: (page?: number) => Promise<void>;
  onCleanFilterProduct: () => Promise<void>;
  allProduct: any[] | undefined;
  useFormFilterProduct: UseFormReturn<IProductFilterDataProps>;
}

export const ProductFilterComponent = ({
  visible,
  onHide,
  onSubmitFilterProduct,
  onCleanFilterProduct,
  allProduct,
  useFormFilterProduct,
}: IProductFilterProps) => {
  const { data: productType } = useQueryGetCatalogueByCode({
    payload: { catalogTypeCode: CatalogTypeCodes.PRODUCT_TYPE_CODE },
  });
  const { data: allTaxes } = useQueryGetAllTaxes({});
  const { setValue, watch } = useFormFilterProduct;

  useEffect(() => {
    setValue('status', '1');
  }, []);

  return (
    <MainFilterComponent
      sidebarProps={{ visible, onHide }}
      onSearch={onSubmitFilterProduct}
      onClean={onCleanFilterProduct}
    >
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Tipo de producto',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: productType,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('productTypeCode', data?.target?.value);
          },
          value: watch('productTypeCode'),
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Código del producto:',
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
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Nombre:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('name', data?.target?.value);
          },
          value: watch('name'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <TextInputComponent
        titleTextComponentProps={{
          text: 'Descripción:',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          onChange: (data) => {
            setValue('description', data?.target?.value);
          },
          value: watch('description'),
          placeholder: 'Ej.: IMP001',
        }}
      />
      <SelectOptionInputComponent
        titleTextComponentProps={{
          text: 'Impuestos',
          textProps: {
            className: 'font-medium',
          },
        }}
        onlyInput={true}
        inputDataComponentProps={{
          options: allTaxes,
          optionLabel: 'name',
          optionValue: 'code',
          placeholder: 'Seleccionar...',
          onChange: (data) => {
            setValue('taxCode', data?.target?.value);
          },
          value: watch('taxCode'),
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
