import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import {
  useMutationFindAllEstablishmentsByTransmitterId,
  useMutationFindEstablishmentById,
} from "@core/establishment/use-queries.hook.application";
import {
  useMutationFindProductById,
  useMutationPatchProduct,
} from "@core/product/use-queries.hook.application";
import { ITaxProps } from "@core/tax/tax.interface.domain";
import { useQueryGetAllTaxes } from "@core/tax/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useMutationFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { useMutationFindTransmitterById } from "@core/transmitter/use-queries.hook.application";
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
  onSubmitUpdateProduct: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

export const useEditProduct = (): IProductEditProps => {
  const params = useParams<{ id: string }>();
  const [loadingUpdateForm, setLoadingUpdateForm] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const useFormEditProduct = useForm<IProductFormProps>({
    defaultValues: {},
  });

  const { data: allTaxes, isPending: isPendingAllTaxes } = useQueryGetAllTaxes(
    {}
  );

  const { data: allProductTypes, isPending: isPendingAllProductTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PRODUCT_TYPE_CODE },
    });

  const {
    mutateAsync: mutateAsyncFindProduct,
    isPending: isPendingFindProduct,
  } = useMutationFindProductById({});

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
    isPending: isPendingTransmitterDataById,
    mutateAsync: mutateAsyncTransmitterDataById,
  } = useMutationFindTransmitterById({});

  const {
    isPending: isPendingEstablishmentById,
    mutateAsync: mutateAsyncFindAllEstablishmentById,
  } = useMutationFindEstablishmentById({});

  const {
    data: allEstablishmentByTransmitterId,
    mutateAsync: mutateAsyncFindAllEstablishmentsByTransmitterId,
    mutate: mutateFindAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const loadInitData = async () => {
    setIsInitialLoading(true);
    const productDataResponse = await mutateAsyncFindProduct({
      payload: {
        id: params.id,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    await mutateAsyncFindAllTransmitterByUserId({
      payload: {
        userId: "7", //TODO Actualizar despues de corregir el api
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

    if (productDataResponse) {
      const transmitterData = await mutateAsyncTransmitterDataById({
        payload: {
          transmitterId: productDataResponse.transmitterId || "7",
        },
        serviceOptions: {
          showAlertMessage: false,
        },
      });

      await mutateAsyncFindAllEstablishmentsByTransmitterId({
        payload: {
          transmitterId: productDataResponse.transmitterId || "7",
        },
        serviceOptions: {
          showAlertMessage: false,
        },
      });

      const establishmentData = await mutateAsyncFindAllEstablishmentById({
        payload: {
          // establishmentId: productDataResponse.establishmentId || '',
          establishmentId: "15", //TODO Actualizar despues de corregir el api
        },
        serviceOptions: {
          showAlertMessage: false,
        },
      });

      if (transmitterData && establishmentData) {
        await resetFormData({
          transmitter: transmitterData,
          establishment: establishmentData,
          productTypeCode: productDataResponse.type.code,
          code: productDataResponse.code,
          auxiliaryCode: productDataResponse?.auxiliaryCode,
          name: productDataResponse.name,
          description: productDataResponse.description,
          taxCatalogValue: productDataResponse.productTax[0].tax,
          price: productDataResponse.value,
        });
      }
    }
    setIsInitialLoading(false);
  };

  const handleSubmitUpdateProduct = (formData: IProductFormProps) => {
    mutateAsyncUpdateProduct({
      payload: {
        transmitterId: Number(formData.transmitter.transmitterId),
        establishmentId: Number(formData.establishment.establishmentId),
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
      transmitter: _productData.transmitter,
      establishment: _productData.establishment,
      productTypeCode: _productData.productTypeCode,
      code: _productData.code,
      auxiliaryCode: _productData?.auxiliaryCode,
      name: _productData.name,
      description: _productData.description,
      taxCatalogValue: _productData.taxCatalogValue,
      price: _productData.price,
    });
    setTimeout(() => {
      setLoadingUpdateForm(false);
    });
  };

  const isLoading = useMemo(() => {
    return (
      isPendingFindProduct ||
      isPendingUpdateProduct ||
      isPendingAllTaxes ||
      isPendingAllProductTypes ||
      loadingUpdateForm ||
      isPendingEstablishmentById ||
      isPendingTransmitterDataById ||
      // isPendingAllEstablishmentData ||
      isPendingAllTransmitterByUserId ||
      isInitialLoading
    );
  }, [
    isPendingFindProduct,
    isPendingUpdateProduct,
    isPendingAllTaxes,
    isPendingAllProductTypes,
    loadingUpdateForm,
    isPendingEstablishmentById,
    isPendingTransmitterDataById,
    // isPendingAllEstablishmentData,
    isPendingAllTransmitterByUserId,
    isInitialLoading,
  ]);

  useEffect(() => {
    if (params?.id != null && params?.id != undefined && params?.id != "") {
      loadInitData();
    }
  }, []);

  // useEffect(() => {
  //   if (useFormEditProduct.watch("transmitter")) {
  //     mutateFindAllEstablishmentsByTransmitterId({
  //       payload: {
  //         transmitterId: useFormEditProduct.watch("transmitter").transmitterId,
  //       },
  //       serviceOptions: {
  //         showAlertMessage: false,
  //       },
  //     });
  //   }
  // }, [useFormEditProduct.watch("transmitter")]);

  return {
    isLoading,
    useFormEditProduct,
    allTaxes,
    allProductTypes,
    allEstablishmentByTransmitterId,
    allTransmitterByUserId,
    onSubmitUpdateProduct,
  };
};
