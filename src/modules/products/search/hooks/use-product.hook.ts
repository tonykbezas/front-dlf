import { IProductFilterDataProps, IProductProps } from '@core/product/product.interface.domain';
import {
  useMutationActiveProduct,
  useMutationDeleteProduct,
  useMutationFindProductWithPaginationByFilterData,
  useQueryGetAllProduct,
} from '@core/product/use-queries.hook.application';
import { IHttpResponse, IPaginatedDataProps } from '@interfaces/global.interface';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

export interface IProductSearchProps {
  productPaginated: IPaginatedDataProps<IProductProps[]> | undefined;
  isPendingProductPaginated: boolean;
  onSubmitFilterProduct: (page?: number) => Promise<void>;
  useFormFilterProduct: UseFormReturn<IProductFilterDataProps>;
  onCleanFilterProduct: () => Promise<void>;
  allProduct: IProductProps[] | undefined;
  isPendingAllProduct: boolean;
  isPendingActiveProduct: boolean;
  mutateDeleteProduct: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  mutateActiveProduct: UseMutateAsyncFunction<IHttpResponse, Error, any, unknown>;
  isPendingDeleteProduct: boolean;
}

export const useProduct = (): IProductSearchProps => {
  const useFormFilterProduct = useForm<IProductFilterDataProps>();
  const {
    data: productPaginated,
    isPending: isPendingProductPaginated,
    mutateAsync: mutateProductPaginated,
  } = useMutationFindProductWithPaginationByFilterData({});

  const getProductPaginated = async (): Promise<void> => {
    await mutateProductPaginated({});
  };

  useEffect(() => {
    getProductPaginated();
  }, []);

  const onSubmitFilterProduct = async (page?: number): Promise<void> => {
    const formData: IProductFilterDataProps = useFormFilterProduct.getValues();
    await mutateProductPaginated({
      payload: {
        filterData: formData,
        paginationData: { page: page || 1 },
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onCleanFilterProduct = async (): Promise<void> => {
    useFormFilterProduct.reset();
  };

  const { data: allProduct, isPending: isPendingAllProduct } = useQueryGetAllProduct({});

  const { mutateAsync: mutateDeleteProduct, isPending: isPendingDeleteProduct } =
    useMutationDeleteProduct({});

  const { mutateAsync: mutateActiveProduct, isPending: isPendingActiveProduct } =
    useMutationActiveProduct({});

  return {
    productPaginated,
    isPendingProductPaginated,
    onSubmitFilterProduct,
    useFormFilterProduct,
    onCleanFilterProduct,
    allProduct,
    isPendingAllProduct,
    mutateDeleteProduct,
    mutateActiveProduct,
    isPendingDeleteProduct,
    isPendingActiveProduct
  };
};
