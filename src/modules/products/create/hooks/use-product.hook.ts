
import { IProductPayload } from '@core/product/product.interface.domain';
import { useMutationSaveProduct } from '@core/product/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { IProductFormProps } from '@modules/products/shared/interfaces/product-form.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IProductSaveProps {
  mutateSaveProduct: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  useFormProduct: UseFormReturn<IProductFormProps>;
  isPendingSaveProduct: boolean;
}

export const useProduct = (): IProductSaveProps => {
  const useFormProduct = useForm<IProductFormProps>();
  const { mutate: mutateSaveProduct, isPending: isPendingSaveProduct } = useMutationSaveProduct({});
  return {
    mutateSaveProduct,
    useFormProduct,
    isPendingSaveProduct,
  };
};
