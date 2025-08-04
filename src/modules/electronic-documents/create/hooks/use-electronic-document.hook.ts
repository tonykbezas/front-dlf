import { useMemo } from "react";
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
} from "../interfaces/electronic-document.interface";
import { ToastMessageDefaultProps } from "@constants/default-properties/toast-default.props";
import { _globalToastRef } from "@contexts/toast.context";
import {
  IElectronicDocumentDetailPayload,
  IElectronicDocumentPayload,
  IPaymentMethodPayloadProps,
  ISriAuthorizationResponseProps,
  ISriValidationResponseProps,
} from "@core/electronic-documents/electronic-documents.interface.domain";
import { format } from "@formkit/tempo";
import {
  ElectronicDocumentFormSchema,
  ElectronicDocumentWithClientFormSchema,
} from "../schemas/electronic-document-form.schema";
import { useMutationSaveElectronicDocuments } from "@core/electronic-documents/use-queries.hook.application";
import { IEmissionPointProps } from "@core/emission-point/emission-point.interface.domain";
import { IElectronicDocumentFormDataProps } from "../interfaces/electronic-document-form.interface";
import { MessageListSRIComponent } from "@atoms/lists/messages-list-sri.component";
import ErrorToastListComponent from "@molecules/error-message/error-toast-list.component";

export interface IUseCreateElectronicDocumentProps {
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
  handleSubmitElectronicDocumentData: (formData: any) => {};
  findEstablishmentByTransmitterSelected: (
    transmitterId: string
  ) => Promise<void>;
  findEmissionPointByEstablihsmentSelected: (
    establishmentId: string
  ) => Promise<void>;
  searchClienteByText: (searchClienteText: string) => void;
}

export const useElectronicDocument = ({
  totalDetails,
  electronicDocumentDetailItems,
  isNewClient,
}: {
  isNewClient: boolean;
  tipValue: number;
  electronicDocumentDetailItems:
    | IElectronicDocumentDetailItemProps[]
    | undefined;
  totalDetails: ITotalDetailsProps | undefined;
}): IUseCreateElectronicDocumentProps => {
  const { userData } = useAppState();

  const useFormElectronicDocument = useForm<IElectronicDocumentFormDataProps>({
    defaultValues: {},
    resolver: zodResolver(
      isNewClient
        ? ElectronicDocumentWithClientFormSchema
        : ElectronicDocumentFormSchema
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
  } = useMutationFindAllEstablishmentsByTransmitterId({});

  const {
    data: allEmissionPointByEstablishmentId,
    mutate: mutateFindAllEmissionPointByEstablishmentId,
  } = useMutationFindEmissionPointByEstablishmentId({});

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
          taxDetails: item.taxValues.map((item) => ({
            ...item,
            rate: item.rate * 100,
          })),
          totalPriceWithoutTax: item.subtotalWithDiscount,
        };
        return mewItemData;
      }) || []
    );
  };

  const onSubmitElectronicDocumentData = async (): Promise<void> => {
    const formData: IElectronicDocumentFormDataProps =
      useFormElectronicDocument.getValues();
    console.log({ formData });
    if (!formData?.electronicDocumentTypeCode) {
      console.log("Falta electronicDocumentTypeCode");
      return;
    }

    if (!formData?.transmitter) {
      console.log("Falta transmitter");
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

    const itemsDetail = adaptElectronicDocumentDetailItemPropsToProductProps(
      electronicDocumentDetailItems
    );

    const paymentMethodData = formData?.paymentMethod?.map(
      (item): IPaymentMethodPayloadProps => {
        return {
          paymentMethodCode: item.paymentMethodType.code,
          total: item.paymentValue,
          paymentTerm:
            item?.paymentTerm === undefined || item?.paymentTerm === null
              ? undefined
              : String(item.paymentTerm),
          timeUnitCode: item.timeUnitType?.code,
        };
      }
    );

    const electronicDocumentData: IElectronicDocumentPayload = {
      tributaryInformation: {
        documentCode: formData.electronicDocumentTypeCode,
        transmitterId: formData.transmitter.transmitterId,
        establishmentId: formData.establishment.establishmentId,
        emissionPointId: formData.emissionPoint.emissionPointId,
      },
      electronicDocumentInfo: {
        transmitterId: formData.transmitter.transmitterId,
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
        // totalWithoutTaxes: totalDetails.subtotal,
        totalWithoutTaxes: totalDetails.subtotal - totalDetails.totalDiscount,
        totalDiscount: totalDetails.totalDiscount,
        tip: totalDetails.tipValue,
        total: totalDetails.total,
        currencyCode: formData.currencyCode,
        ivaRetentionValue: 0,
        rentRetentionValue: 0,
        // totalWithTaxes: totalDetails.subtotalTaxes,
        totalWithTaxes: totalDetails.subtotalTaxes.map((item) => ({
          ...item,
          rate: item.rate * 100,
        })),
        payments: paymentMethodData,
      },
      detail: itemsDetail,
      additionalInformation: formData.additionalInformation?.map((item) => ({
        name: item.name,
        value: item.value,
      })),
    };
    console.log({ PAYLOAD: electronicDocumentData });
    try {
      const response = await saveElectronicDocumentsAsync({
        payload: electronicDocumentData,
        serviceOptions: {
          showAlertMessage: false,
        },
      });
      console.log({
        response: response,
      });

      if ("receptionStatus" in response) {
        const receptionResponse: ISriValidationResponseProps = response;
        _globalToastRef?.current?.show({
          severity:
            receptionResponse.receptionStatus === "DEVUELTA" ||
            receptionResponse.receptionStatus === "RECHAZADA"
              ? "error"
              : "success",
          summary: `Factura ${receptionResponse.receptionJson.estado} por el SRI`,
          detail: Array.isArray(receptionResponse.receptionJson.mensajes)
            ? MessageListSRIComponent({
                messages: receptionResponse.receptionJson.mensajes,
              })
            : receptionResponse.receptionJson.mensajes,
          life: ToastMessageDefaultProps.LIFE,
        });

        console.log({
          receptionStatus: response.receptionJson,
        });
      }
      if ("authorizationStatus" in response) {
        const authorizationResponse =
          response as ISriAuthorizationResponseProps;
        _globalToastRef?.current?.show({
          severity:
            response.authorizationStatus === "NO AUTORIZADO"
              ? "error"
              : "success",
          summary: `Factura ${
            authorizationResponse.authorizationJson?.estado || ""
          } por el SRI`,
          detail: Array.isArray(
            authorizationResponse.authorizationJson?.mensajes
          )
            ? MessageListSRIComponent({
                messages: authorizationResponse.authorizationJson?.mensajes,
              })
            : authorizationResponse.authorizationJson?.mensajes,
          life: ToastMessageDefaultProps.LIFE,
        });
        // console.log({
        //   receptionStatus: response.receptionJson,
        // });
        // console.log({
        //   receptionStatus: response.authorizationStatus,
        // });
      }

      // _globalToastRef?.current?.show({
      //   severity: "success",
      //   summary: "Factura guardada exitosamente",
      //   detail: "Los datos de la factura fueron registrados exitosamente",
      //   life: ToastMessageDefaultProps.LIFE,
      // });
      // setShowLoadingCoversScreen(false);
    } catch (error: any) {

      _globalToastRef?.current?.show({
        severity: "warn",
        summary: "Factura con inconsitencias",
        detail: ErrorToastListComponent(error?.message || []),
        life: ToastMessageDefaultProps.LIFE,
      });
      // setShowLoadingCoversScreen(false);
    }
  };

  const onErrorElectronicDocumentData = async (): Promise<void> => {
    _globalToastRef?.current?.show({
      severity: "error",
      summary: "Información incorrecta",
      detail:
        "La información ingresada no es válida, revisa la información y corriguela",
      life: ToastMessageDefaultProps.LIFE,
    });
  };

  const handleSubmitElectronicDocumentData =
    useFormElectronicDocument.handleSubmit(
      onSubmitElectronicDocumentData,
      onErrorElectronicDocumentData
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
    handleSubmitElectronicDocumentData,
  };
};
