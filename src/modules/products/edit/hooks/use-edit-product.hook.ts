import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import {
  useMutationFindAllEstablishmentsByTransmitterId,
} from "@core/establishment/use-queries.hook.application";
import {
  useMutationFindProductById,
  useMutationPatchProduct,
} from "@core/product/use-queries.hook.application";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import {
  useMutationGetAllTaxes,
} from "@core/tax/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useMutationFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { IProductFormProps } from "@modules/products/shared/interfaces/product-form.interface";
import { useEffect, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useParams } from "react-router";

export interface IProductEditProps {
  isLoading: boolean;
  useFormEditProduct: UseFormReturn<IProductFormProps>;
  allTaxes: ITaxProps[] | undefined;
  allProductTypes: ICatalogValueProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  onSubmitUpdateProduct: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useEditProduct = (): IProductEditProps => {
  const params = useParams<{ id: string }>();
  const { userData } = useAppState();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const useFormEditProduct = useForm<IProductFormProps>({
    defaultValues: {},
  });

  const { data: allProductTypes, isPending: isPendingAllProductTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PRODUCT_TYPE_CODE },
    });

  const {
    mutateAsync: mutateAsyncFindProduct,
    isPending: isPendingFindProduct,
  } = useMutationFindProductById({});

  const {
    data: allTaxes,
    mutateAsync: mutationAsyncGetAllTaxes,
    isPending: isPendingGetAllTaxes,
  } = useMutationGetAllTaxes({});

  const {
    mutateAsync: mutateAsyncUpdateProduct,
    isPending: isPendingUpdateProduct,
  } = useMutationPatchProduct(params.id, {});

  const {
    data: allTransmitterByUserId,
    isPending: isPendingAllTransmitterByUserId,
    mutateAsync: mutateAsyncFindAllTransmitterByUserId,
  } = useMutationFindAllTransmitterByUserId({});

  const {
    data: allEstablishmentByTransmitterId,
    mutateAsync: mutateAsyncFindAllEstablishmentsByTransmitterId,
    mutate: mutateFindAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const loadInitData = async () => {
    setIsInitialLoading(true);
    const allTaxesList = await mutationAsyncGetAllTaxes({
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    await mutateAsyncFindAllTransmitterByUserId({
      payload: {
        userId: userData?.userId,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    const productDataResponse = await mutateAsyncFindProduct({
      payload: {
        id: params.id,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    if (productDataResponse) {
      await mutateAsyncFindAllEstablishmentsByTransmitterId({
        payload: {
          transmitterId: productDataResponse.transmitterId,
        },
        serviceOptions: {
          showAlertMessage: false,
        },
      });

      const taxCatalogValue = allTaxesList?.find(
        (item) => productDataResponse.productTax[0].tax.code === item.code
      );

      const formProductData: IProductFormProps = {
        transmitterId: productDataResponse.transmitterId,
        establishmentId: "19",
        productTypeCode: productDataResponse.type.code,
        code: productDataResponse.code,
        auxiliaryCode: productDataResponse?.auxiliaryCode,
        name: productDataResponse.name,
        description: productDataResponse.description,
        taxCatalogValue: taxCatalogValue!,
        price: productDataResponse.value,
        status: productDataResponse.status,
      };

      await resetFormData(formProductData);
    }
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

  const handleSubmitUpdateProduct = (formData: IProductFormProps) => {
    mutateAsyncUpdateProduct({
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

  const onSubmitUpdateProduct = useFormEditProduct.handleSubmit(
    handleSubmitUpdateProduct
  );

  const resetFormData = async (_productData: IProductFormProps) => {
    setLoadingUpdateForm(true);

    useFormEditProduct.reset({
      transmitterId: _productData.transmitterId,
      establishmentId: _productData.establishmentId,
      productTypeCode: _productData.productTypeCode,
      code: _productData.code,
      auxiliaryCode: _productData?.auxiliaryCode,
      name: _productData.name,
      description: _productData.description,
      taxCatalogValue: _productData.taxCatalogValue,
      price: _productData.price,
      status: _productData.status,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };

  const isLoading = useMemo(() => {
    return (
      isPendingFindProduct ||
      isPendingUpdateProduct ||
      isPendingGetAllTaxes ||
      isPendingAllProductTypes ||
      loadingUpdateForm ||
      isPendingAllTransmitterByUserId ||
      isInitialLoading
    );
  }, [
    isPendingFindProduct,
    isPendingUpdateProduct,
    isPendingGetAllTaxes,
    isPendingAllProductTypes,
    loadingUpdateForm,
    isPendingAllTransmitterByUserId,
    isInitialLoading,
  ]);

  useEffect(() => {
    if (params?.id != null && params?.id != undefined && params?.id != "") {
      loadInitData();
    }
  }, []);

  return {
    isLoading,
    useFormEditProduct,
    allTaxes,
    allProductTypes,
    allEstablishmentByTransmitterId,
    allTransmitterByUserId,
    findEstablishmentByTransmitterSelected,
    onSubmitUpdateProduct,
  };
};
