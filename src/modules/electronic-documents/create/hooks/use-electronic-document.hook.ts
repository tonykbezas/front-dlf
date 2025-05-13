import { useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { zodResolver } from "@hookform/resolvers/zod";
import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import { useMutationFindEmissionPointByEstablishmentId } from "@core/emission-point/use-queries.hook.application";
import { IEstablishmentProps } from "@core/establishment/establishment.interface.domain";
import { ICatalogValueProps } from "@core/catalog-value/catalogue-value.interface.domain";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter-user/use-queries.hook.application";
import { ITransmitterUserProps } from "@core/transmitter-user/transmitter-user.interface.domain";
import { useMutationSearchClientByTextSearch } from "@core/client/use-queries.hook.application";
import { IClientValueProps } from "@core/client/client-value.interface.domain";
import {
  IElectronicDocumentDetailItemProps,
  ITotalDetailsProps,
} from "../interfaces/tax-document.interface";
import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
import { _globalToastRef } from "@contexts/toast.context";
import {
  IElectronicDocumentDetailPayload,
  IElectronicDocumentPayload,
  IPaymentMethodPayloadProps,
} from "@core/electronic-documents/electronic-documents.interface.domain";
import { format } from "@formkit/tempo";
import {
  TaxDocumentFormSchema,
  TaxDocumentWithClientFormSchema,
} from "../schemas/tax-document-form.schema";
import { useMutationSaveElectronicDocuments } from "@core/electronic-documents/use-queries.hook.application";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IElectronicDocumentFormDataProps } from "../interfaces/electronic-document-form.interface";

export interface IUseCreateTaxDocumentProps {
  isLoading: boolean;
  useFormElectronicDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  allElectronicDocumentTypes: ICatalogValueProps[] | undefined;
  allCurrencyTypes: ICatalogValueProps[] | undefined;
  allPaymentMethods: ICatalogValueProps[] | undefined;
  allIdentification: ICatalogValueProps[] | undefined;
  allClientTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allEmissionPointByEstablishmentId: IEmissionPointProps[] | undefined;
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;
  handleSubmitBillDocumentData: (formData: any) => {};
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  findEmissionPointByEstablihsmentSelected: (
    establishmentId: string
  ) => Promise<void>;
  searchClienteByText: (searchClienteText: string) => void;
}

// export const DefaulElectronicDocumentFormData: IElectronicDocumentFormDataProps =
//   {
//     paymentMethod: undefined,
//     transmitterUser: undefined,
//     establishment: undefined,
//     emissionPoint: undefined,
//     emitionDate: undefined,
//     additionalInformation: undefined,
//     // isNewClient: false,
//     searchedClientData: undefined,
//     clientType: undefined,
//     saveNewClient: false,
//     email: undefined,
//     identificationType: undefined,
//     identification: undefined,
//     fullName: undefined,
//     phoneNumber: undefined,
//     address: undefined,
//   };

export const useElectronicDocument = ({
  // electronicDocumentTypeCode,
  totalDetails,
  taxDocumentDetailItems,
  // totalValue,
  isNewClient,
  tipValue,
}: {
  isNewClient: boolean;
  tipValue: number;
  // electronicDocumentTypeCode: string;
  taxDocumentDetailItems: IElectronicDocumentDetailItemProps[] | undefined;
  totalDetails: ITotalDetailsProps | undefined;
  // totalValue: number;
}): IUseCreateTaxDocumentProps => {
  const { userData } = useAppState();

  const useFormElectronicDocument = useForm<IElectronicDocumentFormDataProps>({
    defaultValues: {},
    resolver: zodResolver(
      isNewClient ? TaxDocumentWithClientFormSchema : TaxDocumentFormSchema
    ),
  });

  const {
    data: allElectronicDocumentTypes,
    isPending: isPendingAllElectronicDocumentTypes,
  } = useQueryGetCatalogueByCode({
    payload: {
      catalogTypeCode: CatalogTypeCodes.ELECTRONIC_DOCUMENT_TYPE_CODE,
    },
  });

  const { data: allPaymentMethods, isPending: isPendingAllPaymentMethods } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PAYMENT_METHODS_CODE },
    });

  const { data: allCurrencyTypes, isPending: isPendingAllCurrencyTypes } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.CURRENCY_TYPES },
    });

  const { data: allIdentification, isPending: isPendingAllIdentificationType } =
    useQueryGetCatalogueByCode({
      queryKey: "identificationQuery",
      payload: {
        catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

  const { data: allClientTypes, isPending: isPendingAllClientTypes } =
    useQueryGetCatalogueByCode({
      queryKey: "clientTypesQuery",
      payload: {
        catalogTypeCode: CatalogTypeCodes.CLIENT_TYPE_CODE,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

  const {
    data: allTransmitterByUserId,
    isPending: isPendingAllTransmitterByUserId,
  } = useQueryFindAllTransmitterByUserId({
    payload: {
      userId: userData?.userId,
    },
  });

  const {
    data: allEstablishmentByTransmitterId,
    mutate: mutateFindAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({
    // onSuccess: (responseData) => {
    //   const establishmentList = responseData as
    //     | IEstablishmentProps[]
    //     | undefined;
    //   if (establishmentList?.length === 1) {
    //     useElectronicDocument.setValue("establishment", establishmentList[0], {
    //       shouldDirty: true,
    //     });
    //     setEstablishmentSelected(establishmentList[0]);
    //   }
    // },
  });

  const {
    data: allEmissionPointByEstablishmentId,
    mutate: mutateFindAllEmissionPointByEstablishmentId,
  } = useMutationFindEmissionPointByEstablishmentId({
    // onSuccess: (responseData) => {
    //   const emissionPointList = responseData as
    //     | IEmissionPointProps[]
    //     | undefined;
    //   if (emissionPointList?.length === 1) {
    //     useElectronicDocument.setValue("emissionPoint", emissionPointList[0], {
    //       shouldDirty: true,
    //     });
    //     setEmissionPointSelected(emissionPointList[0]);
    //   }
    // },
  });

  const {
    data: allClientesByNameOrIdentification,
    isPending: isPendingAllClientesByNameOrIdentification,
    mutate: findAllClientesByNameOrIdentification,
  } = useMutationSearchClientByTextSearch({});

  const {
    data: electronicDocumentsData,
    isPending: isPendingSaveElectronicDocuments,
    mutateAsync: saveElectronicDocumentsAsync,
  } = useMutationSaveElectronicDocuments({});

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

  const findEmissionPointByEstablihsmentSelected = async (
    establishmentId: string
  ) => {
    mutateFindAllEmissionPointByEstablishmentId({
      payload: {
        establishmentId: establishmentId,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });
  };

  const searchClienteByText = (searchClienteByText: string): void => {
    findAllClientesByNameOrIdentification({
      payload: {
        clientTextSearch: searchClienteByText,
      },
    });
  };

  const adaptElectronicDocumentDetailItemPropsToProductProps = (
    itemsDataList: IElectronicDocumentDetailItemProps[] | undefined
  ): IElectronicDocumentDetailPayload[] => {
    return (
      itemsDataList?.map((item) => {
        const mewItemData: IElectronicDocumentDetailPayload = {
          itemCode: item.itemCode,
          mainCode: item.itemCode,
          auxiliaryCode: item.itemAuxiliaryCode,
          description: item.itemDescription,
          additionalInformation: item.additionalItemDescription?.map(
            (item) => ({
              name: item.name,
              value: item.value,
            })
          ),
          unitPrice: item.itemPrice,
          quantity: item.quantity,
          discount: item.discountTotalValue,
          taxDetails: item.taxValues,
          totalPriceWithoutTax: item.subtotal,
          // taxDetails: [
          //   {
          //     taxDetailTypeCode: "DLF-CAT-VAL-TDT-EDT",
          //     taxTypeCode: item.ivaTaxCatalog?.codePercentage || "", // "TIM-IVA",
          //     taxCode: item.ivaTaxCatalog?.code || "", // "IVA-15",
          //     taxableBase: -1,
          //     taxValue: item.ivaTaxValue,
          //     rate: item.ivaTaxCatalog?.value || 0,
          //     additionalDiscount: -1,
          //   },
          // ],
          // totalPriceWithoutTax: ,

          // productId: item.itemId,
          // productName: item.itemName,
          // productDescription: item.itemDescription,
          // quantity: item.quantity,
          // subtotal: item.subtotal,
          // discount: item.discountTotalValue,
          // subtotalDiscount: item.subtotalWithDiscount,
          // taxApplicated: item.ivaTaxCatalog?.code!,
          // valueTaxApplicated: String(item.ivaTaxCatalog?.value),
          // total: item.subtotalWithDiscountAndIVA,
        };
        return mewItemData;
      }) || []
    );
  };

  const onSubmitBillDocumentData = async (): Promise<void> => {
    const formData: IElectronicDocumentFormDataProps =
      useFormElectronicDocument.getValues();
    console.log({ formData });
    if (!formData?.electronicDocumentTypeCode) {
      console.log("Falta electronicDocumentTypeCode");
      return;
    }

    if (!formData?.transmitterUser) {
      console.log("Falta transmitterUser");
      return;
    }

    if (!formData?.establishment) {
      console.log("Falta establishment");
      return;
    }

    if (!formData?.emissionPoint) {
      console.log("Falta emissionPoint");
      return;
    }

    if (!formData?.paymentMethod) {
      console.log("Falta paymentMethod");
      return;
    }

    if (!formData?.currencyCode) {
      console.log("Falta currencyCode");
      return;
    }

    if (!totalDetails) {
      console.log("Falta totalDetails");
      return;
    }

    const newClientData = isNewClient
      ? {
          clientTypeCode: formData.clientType?.code || "",
          identificationTypeCode: formData.identificationType?.code || "",
          identityNumber: formData.identification || "",
          name: formData.fullName || "",
          mobilePhone: formData.phoneNumber || "",
          email: formData.email || "",
          completeAddress: formData.address || "",
        }
      : undefined;
    console.log({ taxDocumentDetailItems });

    const itemsDetail = adaptElectronicDocumentDetailItemPropsToProductProps(
      taxDocumentDetailItems
    );

    const paymentMethodData = formData?.paymentMethod?.map(
      (item): IPaymentMethodPayloadProps => {
        return {
          paymentMethodCode: item.paymentMethodType.code,
          total: item.paymentValue,
          paymentTerm: String(item.paymentTerm),
          timeUnitCode: item.timeUnitType?.code,
        };
      }
    );

    const electronicDocumentData: IElectronicDocumentPayload = {
      tributaryInformation: {
        documentCode: formData.electronicDocumentTypeCode,
        transmitterId: formData.transmitterUser.transmitterId,
        establishmentId: formData.establishment.establishmentId,
        emissionPointId: formData.emissionPoint.emissionPointId,
      },
      electronicDocumentInfo: {
        transmitterId: formData.transmitterUser.transmitterId,
        establishmentId: formData.establishment.establishmentId,
        emissionDate: format(formData.emitionDate, "YYYY-MM-DD", "en"),
        saveClient: Boolean(formData.saveNewClient),
        clientId: formData.searchedClientData?.clientId,
        clientToSave: newClientData
          ? {
              buyerAddress: newClientData.completeAddress,
              buyerEmail: newClientData.completeAddress,
              buyerFullname: newClientData.name,
              buyerIdentification: newClientData.identityNumber,
              buyerIdentificationTypeCode: newClientData.identificationTypeCode,
              buyerMobilePhone: newClientData.mobilePhone,
              buyerTypeCode: newClientData.clientTypeCode,
            }
          : undefined,
        totalWithoutTaxes: totalDetails.subtotal,
        totalDiscount: totalDetails.totalDiscount,
        tip: totalDetails.tipValue,
        total: totalDetails.total,
        // currencyCode: "DLF-CAT-VAL-MON-USD",
        currencyCode: formData.currencyCode,
        ivaRetentionValue: 0,
        rentRetentionValue: 0,
        totalWithTaxes: totalDetails.subtotalTaxes,
        payments: paymentMethodData,
      },
      detail: itemsDetail,
      additionalInformation: formData.additionalInformation?.map((item) => ({
        name: item.name,
        value: item.value,
      })),
      // electronicDocumentTypeCode: electronicDocumentTypeCode,
      // transmitterId: formData?.transmitterUser?.transmitterId,
      // establishmentId: formData?.establishment?.establishmentId,
      // establishmentCode: formData?.establishment?.code,
      // emissionPointId: formData?.emissionPoint?.emissionPointId,
      // emissionPointCode: formData?.emissionPoint?.code,
      // paymentTypeCode: formData?.paymentMethod?.code,
      // emissionDate: format(formData?.emitionDate, "YYYY-MM-DD", "en"),
      // clientId: formData?.searchedClientData?.clientId,
      // saveClient: formData?.saveNewClient,
      // client: newClientData,
      // products: productData,
      // // faltaria subtotoal sin impuestos: subtotalSinImpuestos
      // subtotalZeroPercent: totalDetails?.subtotalZeroPercent || 0,
      // subtotalIva:
      //   (totalDetails?.subtotalIVA12 || 0) + (totalDetails?.subtotalIVA15 || 0),
      // subtotalNoIvaObject: totalDetails?.subtotalNotSubjectIVA || 0,
      // subtotalIvaExempt: totalDetails?.subtotalIVAExempt || 0,
      // totalPromotion: totalDetails?.totalDiscount || 0,
      // iceValue: totalDetails?.iceValue || 0,
      // ivaValue:
      //   (totalDetails?.iva12Value || 0) + (totalDetails?.iva15Value || 0),
      // irpbnrValue: totalDetails?.irbpnrValue || 0,
      // subtotalWithTax: totalValue, // este es subtotal seria la suma de: (subtotalSinImpuestos - Descuento + sumatoriaDeImpuestos)?
      // tipValue: tipValue || 0,
      // total: totalValue,
      // additionalInformation: formData.additionalInformation,

      // taxApplicated: "IVA 15", // no se puede poner como string que tax se aplico ya que pueden ser varios IVA-0, IVA-15, ICE, etc
      // valueTaxApplicated: "0.15", // se suma todos los tax ??
    };
    console.log({ PAYLOAD: electronicDocumentData });
    // try {
    //   // const response = await saveElectronicDocumentsAsync({
    //   //   payload: electronicDocumentData,
    //   //   serviceOptions: {
    //   //     showAlertMessage: true,
    //   //   },
    //   // });
    //   // console.log({
    //   //   response,
    //   // });

    //   // _globalToastRef?.current?.show({
    //   //   severity: 'success',
    //   //   summary: 'Factura guardada exitosamente',
    //   //   detail: 'Los datos de la factura fueron registrados exitosamente',
    //   //   life: ToastMessageDefaultProps.LIFE,
    //   // });
    //   // setShowLoadingCoversScreen(false);
    // } catch (error) {
    //   // setShowLoadingCoversScreen(false);
    // }
  };

  const onErrorBillDocumentData = async (): Promise<void> => {
    _globalToastRef?.current?.show({
      severity: "error",
      summary: "Información incorrecta",
      detail:
        "La información ingresada no es válida, revisa la información y corriguela",
      life: ToastMessageDefaultProps.LIFE,
    });
  };

  const handleSubmitBillDocumentData = useFormElectronicDocument.handleSubmit(
    onSubmitBillDocumentData,
    onErrorBillDocumentData
  );

  const isLoading = useMemo(() => {
    return (
      isPendingAllIdentificationType ||
      isPendingAllCurrencyTypes ||
      isPendingAllPaymentMethods ||
      isPendingAllClientTypes ||
      isPendingAllTransmitterByUserId ||
      isPendingAllElectronicDocumentTypes
    );
  }, [
    isPendingAllIdentificationType,
    isPendingAllCurrencyTypes,
    isPendingAllClientTypes,
    isPendingAllPaymentMethods,
    isPendingAllTransmitterByUserId,
    isPendingAllElectronicDocumentTypes,
  ]);

  return {
    isLoading,
    useFormElectronicDocument,
    allElectronicDocumentTypes,
    allPaymentMethods,
    allCurrencyTypes,
    allIdentification,
    allClientTypes,
    allTransmitterByUserId,
    allEstablishmentByTransmitterId,
    allEmissionPointByEstablishmentId,
    allClientesByNameOrIdentification,
    isPendingAllClientesByNameOrIdentification,
    findEstablishmentByTransmitterSelected,
    findEmissionPointByEstablihsmentSelected,
    searchClienteByText,
    handleSubmitBillDocumentData,
  };
};
