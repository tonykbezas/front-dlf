import {
  IProductFilterDataProps,
  IProductProps,
} from "@core/product/product.interface.domain";
import {
  useMutationActiveProduct,
  useMutationDeleteProduct,
  useMutationFindProductWithPaginationByFilterData,
  useQueryGetAllProduct,
} from "@core/product/use-queries.hook.application";
import {
  IHttpResponse,
  IPaginatedDataProps,
  IQueryHookProps,
} from "@interfaces/global.interface";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export interface IProductSearchProps {
  productPaginated: IPaginatedDataProps<IProductProps[]> | undefined;
  isPendingProductPaginated: boolean;
  useFormFilterProduct: UseFormReturn<IProductFilterDataProps>;
  allProduct: IProductProps[] | undefined;
  isPendingAllProduct: boolean;
  isPendingActiveProduct: boolean;
  isPendingDeleteProduct: boolean;
  onSubmitFilterProduct: (page?: number) => Promise<void>;
  onCleanFilterProduct: () => Promise<void>;
  mutateDeleteProduct: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{
      id: string;
    }>,
    unknown
  >;
  mutateActiveProduct: UseMutateAsyncFunction<
    IHttpResponse,
    Error,
    IQueryHookProps<{
      id: string;
    }>,
    unknown
  >;
}

export const useSearchProduct = (): IProductSearchProps => {
  const useFormFilterProduct = useForm<IProductFilterDataProps>();
  const {
    data: productPaginated,
    isPending: isPendingProductPaginated,
    mutateAsync: mutateProductPaginated,
  } = useMutationFindProductWithPaginationByFilterData({});

  const getProductPaginated = async (): Promise<void> => {
    await mutateProductPaginated({});
  };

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

  const { data: allProduct, isPending: isPendingAllProduct } =
    useQueryGetAllProduct({});

  const {
    mutateAsync: mutateDeleteProduct,
    isPending: isPendingDeleteProduct,
  } = useMutationDeleteProduct({});

  const {
    mutateAsync: mutateActiveProduct,
    isPending: isPendingActiveProduct,
  } = useMutationActiveProduct({});

  useEffect(() => {
    getProductPaginated();
  }, []);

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
    isPendingActiveProduct,
  };
};
