import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import { useMutationSaveProduct } from "@core/product/use-queries.hook.application";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { useQueryGetAllTaxes } from "@core/tax/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useMutationFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { IProductFormProps } from "@modules/products/shared/interfaces/product-form.interface";
import { ProductFormSchema } from "@modules/products/shared/schemas/product-form.schema";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

export interface IProductSaveProps {
  isLoading: boolean;
  allTaxes: ITaxProps[] | undefined;
  allProductTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  useFormProduct: UseFormReturn<IProductFormProps>;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  onSubmitCreateProduct: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useProduct = (): IProductSaveProps => {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const { userData } = useAppState();

  const useFormProduct = useForm<IProductFormProps>({
    defaultValues: {},
    resolver: zodResolver(ProductFormSchema),
  });

  const { data: allTaxes, isPending: isPendingAllTaxes } = useQueryGetAllTaxes(
    {}
  );

  const { data: allProductTypes, isPending: isPendingAllProductTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PRODUCT_TYPE_CODE },
    });

  const {
    data: allTransmitterByUserId,
    isPending: isPendingAllTransmitterByUserId,
    mutateAsync: mutateAsyncFindAllTransmitterByUserId,
  } = useMutationFindAllTransmitterByUserId({});

  const {
    data: allEstablishmentByTransmitterId,
    mutate: mutateFindAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const {
    mutateAsync: mutateAsyncCreateProduct,
    isPending: isPendingCreateProduct,
  } = useMutationSaveProduct({});

  const loadInitData = async () => {
    setIsInitialLoading(true);
    await mutateAsyncFindAllTransmitterByUserId({
      payload: {
        userId: userData?.userId,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
    setIsInitialLoading(false);
  };

  const findEstablishmentByTransmitterSelected = async (
    transmitterId: string
  ) => {
    mutateFindAllEstablishmentsByTransmitterId({
      payload: {
        transmitterId: transmitterId,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
  };

  const handleSubmitCreateProduct = async () => {
    const formData: IProductFormProps = useFormProduct.getValues();
    await mutateAsyncCreateProduct({
      payload: {
        transmitterId: Number(formData.transmitterId),
        establishmentId: Number(formData.establishmentId),
        productTypeCode: formData.productTypeCode,
        code: formData.code,
        auxiliaryCode: formData.auxiliaryCode,
        name: formData.name,
        description: formData.description,
        primaryTax: {
          code: formData.taxCatalogValue.code,
          taxTypeCode: formData.taxCatalogValue.type.code,
        },
        value: formData.price,
      },
      serviceOptions: {
        showAlertMessage: true,
      },
    });
  };

  const onSubmitCreateProduct = useFormProduct.handleSubmit(
    handleSubmitCreateProduct
  );

  const isLoading = useMemo(() => {
    return (
      isPendingAllTaxes ||
      isPendingAllProductTypes ||
      isPendingAllTransmitterByUserId ||
      isPendingCreateProduct ||
      isInitialLoading
    );
  }, [
    isPendingAllTaxes,
    isPendingAllProductTypes,
    isPendingAllTransmitterByUserId,
    isPendingCreateProduct,
    isInitialLoading,
  ]);

  useEffect(() => {
    loadInitData();
  }, []);

  return {
    isLoading,
    allEstablishmentByTransmitterId,
    allProductTypes,
    allTaxes,
    allTransmitterByUserId,
    useFormProduct,
    findEstablishmentByTransmitterSelected,
    onSubmitCreateProduct,
  };
};
