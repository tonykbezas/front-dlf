
import { IProductProps } from '@core/product/product.interface.domain';
import { useMutationPatchProduct, useQueryFindProductById } from '@core/product/use-queries.hook.application';
import { IHttpResponse } from '@interfaces/global.interface';
import { UseMutateFunction } from '@tanstack/react-query';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IProductEditProps {
  product: IProductProps | undefined;
  mutateUpdateProduct: UseMutateFunction<IHttpResponse, Error, any, unknown>;
  isPendingProduct: boolean;
  useFormEditProduct: UseFormReturn<any>;
}

export const useEditProduct = (productId: string): IProductEditProps => {
  const { data: product, isPending: isPendingProduct } = useQueryFindProductById({
    payload: { id: productId },
  });
  const { data: updatedProduct, mutateAsync: mutateUpdateProduct } =
    useMutationPatchProduct(productId, {});
  const useFormEditProduct = useForm();
  return {
    product,
    mutateUpdateProduct,
    isPendingProduct,
    useFormEditProduct,
  };
};
