import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { useQueryGetCatalogueByCode } from '@core/catalog-value/use-queries.hook.application';
import { zodResolver } from '@hookform/resolvers/zod';
import { CatalogTypeCodes } from '@constants/catalogs-type/catalogs-type.constant';
import { useAppState } from '@contexts/app-state.context';
import { useMutationFindAllEstablishmentsByTransmitterId } from '@core/establishment/use-queries.hook.application';
import { useMutationFindEmissionPointByEstablishmentId } from '@core/emission-point/use-queries.hook.application';
import { IEstablishmentProps } from '@core/establishment/establishment.interface.domain';
import { ICatalogValueProps } from '@core/catalog-value/catalogue-value.interface.domain';
import { useMutationFindAllTransmitterByUserId } from '@core/transmitter-user/use-queries.hook.application';
import { ITransmitterUserProps } from '@core/transmitter-user/transmitter-user.interface.domain';
import { useMutationSearchClientByTextSearch } from '@core/client/use-queries.hook.application';
import { IClientValueProps } from '@core/client/client-value.interface.domain';
import {
  IElectronicDocumentDetailItemProps,
  ITotalDetailsProps,
} from '../interfaces/tax-document.interface';
import { ToastMessageDefaultProps } from '@constants/default-properties/toast-default.props';
import { _globalToastRef } from '@contexts/toast.context';
import {
  IElectronicDocumentPayload,
  IProductDetailElectronicDocumentProps,
} from '@core/electronic-documents/electronic-documents.interface.domain';
import { format } from '@formkit/tempo';
import {
  TaxDocumentFormSchema,
  TaxDocumentWithClientFormSchema,
} from '../schemas/tax-document-form.schema';
import { useMutationSaveElectronicDocuments } from '@core/electronic-documents/use-queries.hook.application';
import { IEmissionPointProps } from '@core/emission-point/emission-point.interface.domain';
import { ISecuentialEmissionPointProps } from '@core/sequential-emission-point/sequential-emission-point.interface.domain';
// import { IClientTaxDocumentFormDataProps } from './use-client-tax-document.hook';

export interface IUseCreateTaxDocumentProps {
  isWebPlatform: boolean;
  useFormBillDocument: UseFormReturn<IElectronicDocumentFormDataProps>;
  allPaymentMethods: ICatalogValueProps[] | undefined;
  allIdentification: ICatalogValueProps[] | undefined;
  allClientTypes: ICatalogValueProps[] | undefined;
  allTransmitterByUserId: ITransmitterUserProps[] | undefined;
  allEstablishmentByTransmitterId: IEstablishmentProps[] | undefined;
  allEmissionPointByEstablishmentId: IEmissionPointProps[] | undefined;

  transmitterUserSelected: ITransmitterUserProps | undefined;
  establishmentSelected: IEstablishmentProps | undefined;
  emissionPointSelected: IEmissionPointProps | undefined;
  currentsequential: ISecuentialEmissionPointProps | undefined;
  allClientesByNameOrIdentification: IClientValueProps[] | undefined;
  isPendingAllClientesByNameOrIdentification: boolean;
  // clientData: IClientValueProps | IClientTaxDocumentFormDataProps | undefined;
  // isNewClient: boolean;
  // setIsNewClient: Dispatch<SetStateAction<boolean>>;
  // loadingCatalogs: boolean;
  setTransmitterSelected: Dispatch<SetStateAction<ITransmitterUserProps | undefined>>;
  setEstablishmentSelected: Dispatch<SetStateAction<IEstablishmentProps | undefined>>;
  setEmissionPointSelected: Dispatch<SetStateAction<IEmissionPointProps | undefined>>;
  setCurrentsequential: Dispatch<SetStateAction<ISecuentialEmissionPointProps | undefined>>;
  searchClienteByText: (searchClienteText: string) => void;
  // setClientData: Dispatch<SetStateAction<IClientValueProps | IClientTaxDocumentFormDataProps | undefined>>;
  handleSubmitBillDocumentData: (formData: any) => {};
}

// export interface IClientTaxDocumentFormDataProps {
//   email: string | undefined;
//   identificationType: ICatalogValueProps | undefined;
//   identification: string | undefined;
//   fullName: string | undefined;
//   phoneNumber: string | undefined;
//   address: string | undefined;
// }

// export interface IClientTaxDocumentFormDataProps {
//   clientType: ICatalogValueProps | undefined;
//   saveNewClient: boolean;
//   email: string | undefined;
//   identificationType: ICatalogValueProps | undefined;
//   identification: string | undefined;
//   fullName: string | undefined;
//   phoneNumber: string | undefined;
//   address: string | undefined;
// }

// export const DefaulClientTaxDocumentFormData: IClientTaxDocumentFormDataProps = {
//   clientType: undefined,
//   saveNewClient: false,
//   email: undefined,
//   identificationType: undefined,
//   identification: undefined,
//   fullName: undefined,
//   phoneNumber: undefined,
//   address: undefined,
// };

export interface IElectronicDocumentFormDataProps {
  paymentMethod: ICatalogValueProps | undefined;
  transmitterUser: ITransmitterUserProps | undefined;
  establishment: IEstablishmentProps | undefined;
  emissionPoint: IEmissionPointProps | undefined;
  emitionDate: any | undefined;

  // isNewClient: boolean;
  searchedClientData?: IClientValueProps | undefined;
  // newClientData?: IClientTaxDocumentFormDataProps;
  additionalInformation: string | undefined;
  clientType: ICatalogValueProps | undefined;
  saveNewClient: boolean;
  email: string | undefined;
  identificationType: ICatalogValueProps | undefined;
  identification: string | undefined;
  fullName: string | undefined;
  phoneNumber: string | undefined;
  address: string | undefined;
}

export const DefaulElectronicDocumentFormData: IElectronicDocumentFormDataProps = {
  paymentMethod: undefined,
  transmitterUser: undefined,
  establishment: undefined,
  emissionPoint: undefined,
  emitionDate: undefined,
  additionalInformation: undefined,
  // isNewClient: false,
  searchedClientData: undefined,
  clientType: undefined,
  saveNewClient: false,
  email: undefined,
  identificationType: undefined,
  identification: undefined,
  fullName: undefined,
  phoneNumber: undefined,
  address: undefined,
};

export const useBillDocument = ({
  electronicDocumentTypeCode,
  totalDetails,
  taxDocumentDetailItems,
  totalValue,
  isNewClient,
  tipValue,
  // clientData,
}: {
  // clientData: IClientValueProps | IClientTaxDocumentFormDataProps | undefined;
  isNewClient: boolean;
  tipValue: number;
  electronicDocumentTypeCode: string;
  taxDocumentDetailItems: IElectronicDocumentDetailItemProps[] | undefined;
  totalDetails: ITotalDetailsProps | undefined;
  totalValue: number;
}): IUseCreateTaxDocumentProps => {
  const { userData, platform, setShowLoadingCoversScreen } = useAppState();
  const [transmitterUserSelected, setTransmitterSelected] = useState<ITransmitterUserProps>();
  const [establishmentSelected, setEstablishmentSelected] = useState<IEstablishmentProps>();
  const [emissionPointSelected, setEmissionPointSelected] = useState<IEmissionPointProps>();
  const [currentsequential, setCurrentsequential] = useState<ISecuentialEmissionPointProps>();

  const useFormBillDocument = useForm<IElectronicDocumentFormDataProps>({
    resolver: zodResolver(isNewClient ? TaxDocumentWithClientFormSchema : TaxDocumentFormSchema),
    defaultValues: DefaulElectronicDocumentFormData,
  });

  const { data: allPaymentMethods, isPending: isPendingAllPaymentMethods } =
    useQueryGetCatalogueByCode({
      payload: { catalogTypeCode: CatalogTypeCodes.PAYMENT_METHODS_CODE },
    });

  const { data: allIdentification, isPending: isPendingAllIdentificationType } =
    useQueryGetCatalogueByCode({
      queryKey: 'identificationQuery',
      payload: {
        catalogTypeCode: CatalogTypeCodes.IDENTIFICATION_TYPE_CODE,
      },
      serviceOptions: {
        showAlertMessage: false,
      },
    });

  const { data: allClientTypes, isPending: isPendingAllClientTypes } = useQueryGetCatalogueByCode({
    queryKey: 'clientTypesQuery',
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
    mutate: findAllTransmitterByUserId,
  } = useMutationFindAllTransmitterByUserId({
    onSuccess: (responseData) => {
      const transmitterUserList = responseData as ITransmitterUserProps[] | undefined;
      if (transmitterUserList?.length === 1) {
        useFormBillDocument.setValue('transmitterUser', transmitterUserList[0], {
          shouldDirty: true,
        });
        setTransmitterSelected(transmitterUserList[0]);
      }
    },
  });

  const {
    data: allEstablishmentByTransmitterId,
    isPending: isPendingAllEstablishmentData,
    mutate: findAllEstablishmentsByTransmitterId,
  } = useMutationFindAllEstablishmentsByTransmitterId({
    onSuccess: (responseData) => {
      const establishmentList = responseData as IEstablishmentProps[] | undefined;
      if (establishmentList?.length === 1) {
        useFormBillDocument.setValue('establishment', establishmentList[0], {
          shouldDirty: true,
        });
        setEstablishmentSelected(establishmentList[0]);
      }
    },
  });

  const {
    data: allEmissionPointByEstablishmentId,
    isPending: isPendingAllEmissionPointByEstablishmentId,
    mutate: findAllEmissionPointByEstablishmentId,
  } = useMutationFindEmissionPointByEstablishmentId({
    onSuccess: (responseData) => {
      const emissionPointList = responseData as IEmissionPointProps[] | undefined;
      if (emissionPointList?.length === 1) {
        useFormBillDocument.setValue('emissionPoint', emissionPointList[0], {
          shouldDirty: true,
        });
        setEmissionPointSelected(emissionPointList[0]);
      }
    },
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

  const searchClienteByText = (searchClienteByText: string): void => {
    findAllClientesByNameOrIdentification({
      payload: {
        clientTextSearch: searchClienteByText,
      },
    });
  };

  const adaptElectronicDocumentDetailItemPropsToProductProps = (
    productDataList: IElectronicDocumentDetailItemProps[] | undefined,
  ): IProductDetailElectronicDocumentProps[] => {
    return (
      productDataList?.map((item) => {
        const mewItemData: IProductDetailElectronicDocumentProps = {
          productId: item.itemId,
          productName: item.itemName,
          productDescription: item.itemDescription,
          quantity: item.quantity,
          subtotal: item.subtotal,
          discount: item.discountTotalValue,
          subtotalDiscount: item.subtotalWithDiscount,
          taxApplicated: item.ivaTaxCatalog?.code!,
          valueTaxApplicated: String(item.ivaTaxCatalog?.value),
          total: item.subtotalWithDiscountAndIVA,
        };
        return mewItemData;
      }) || []
    );
  };

  const onSubmitBillDocumentData = async (
    formData: IElectronicDocumentFormDataProps,
  ): Promise<void> => {
    // if (!clientFormDataIsValid && formData.isNewClient) {
    //   return;
    // }

    // console.log({
    //   formData,
    //   transmitterUser: formData.transmitterUser,
    //   totalDetails,
    //   taxDocumentDetailItems,
    //   totalValue,
    // });
    if (!formData?.transmitterUser) {
      return;
    }

    if (!formData?.establishment) {
      return;
    }

    if (!formData?.emissionPoint) {
      return;
    }

    if (!formData?.paymentMethod) {
      return;
    }
    setShowLoadingCoversScreen(true);

    // if (!formData?.paymentMethod) {
    //   return;
    // }

    // const clientDataAux = clientData as IClientTaxDocumentFormDataProps;
    // console.log({ clientDataAux });
    // const clientId = (clientData as IClientValueProps)?.clientId;

    const newClientData = isNewClient
      ? {
          clientTypeCode: formData.clientType?.code || '',
          identificationTypeCode: formData.identificationType?.code || '',
          identityNumber: formData.identification || '',
          name: formData.fullName || '',
          mobilePhone: formData.phoneNumber || '',
          email: formData.email || '',
          completeAddress: formData.address || '',
        }
      : undefined;
    console.log({ taxDocumentDetailItems });

    const productData =
      adaptElectronicDocumentDetailItemPropsToProductProps(taxDocumentDetailItems);

    const electronicDocumentData: IElectronicDocumentPayload = {
      electronicDocumentTypeCode: electronicDocumentTypeCode,
      transmitterId: formData?.transmitterUser?.transmitterId,
      establishmentId: formData?.establishment?.establishmentId,
      establishmentCode: formData?.establishment?.code,
      emissionPointId: formData?.emissionPoint?.emissionPointId,
      emissionPointCode: formData?.emissionPoint?.code,
      paymentTypeCode: formData?.paymentMethod?.code,
      emissionDate: format(formData?.emitionDate, 'YYYY-MM-DD', 'en'),
      clientId: formData?.searchedClientData?.clientId,
      saveClient: formData?.saveNewClient,
      client: newClientData,
      products: productData,
      // faltaria subtotoal sin impuestos: subtotalSinImpuestos
      subtotalZeroPercent: totalDetails?.subtotalZeroPercent || 0,
      subtotalIva: (totalDetails?.subtotalIVA12 || 0) + (totalDetails?.subtotalIVA15 || 0),
      subtotalNoIvaObject: totalDetails?.subtotalNotSubjectIVA || 0,
      subtotalIvaExempt: totalDetails?.subtotalIVAExempt || 0,
      totalPromotion: totalDetails?.totalDiscount || 0,
      iceValue: totalDetails?.iceValue || 0,
      ivaValue: (totalDetails?.iva12Value || 0) + (totalDetails?.iva15Value || 0),
      irpbnrValue: totalDetails?.irbpnrValue || 0,
      subtotalWithTax: totalValue, // este es subtotal seria la suma de: (subtotalSinImpuestos - Descuento + sumatoriaDeImpuestos)?
      tipValue: tipValue || 0,
      total: totalValue,
      additionalInformation: formData.additionalInformation,

      taxApplicated: 'IVA 15', // no se puede poner como string que tax se aplico ya que pueden ser varios IVA-0, IVA-15, ICE, etc
      valueTaxApplicated: '0.15', // se suma todos los tax ??
    };
    console.log({ electronicDocumentData });
    try {
      const response = await saveElectronicDocumentsAsync({
        payload: electronicDocumentData,
        serviceOptions: {
          showAlertMessage: true,
        },
      });
      console.log({
        response,
      });

      // _globalToastRef?.current?.show({
      //   severity: 'success',
      //   summary: 'Factura guardada exitosamente',
      //   detail: 'Los datos de la factura fueron registrados exitosamente',
      //   life: ToastMessageDefaultProps.LIFE,
      // });
      setShowLoadingCoversScreen(false);
    } catch (error) {
      setShowLoadingCoversScreen(false);
    }
  };

  const onErrorBillDocumentData = async (): Promise<void> => {
    _globalToastRef?.current?.show({
      severity: 'error',
      summary: 'Información incorrecta',
      detail: 'La información ingresada no es válida, revisa la información y corriguela',
      life: ToastMessageDefaultProps.LIFE,
    });
  };

  const handleSubmitBillDocumentData = useFormBillDocument.handleSubmit(
    onSubmitBillDocumentData,
    onErrorBillDocumentData,
  );

  const isWebPlatform = useMemo(() => platform === 'web', [platform]);

  useEffect(() => {
    if (userData?.userId) {
      findAllTransmitterByUserId({
        payload: {
          userId: userData.userId,
        },
      });
    }
  }, [userData]);

  useEffect(() => {
    if (transmitterUserSelected) {
      findAllEstablishmentsByTransmitterId({
        payload: {
          transmitterId: transmitterUserSelected.transmitterId,
        },
      });
    }
  }, [transmitterUserSelected]);

  useEffect(() => {
    if (establishmentSelected) {
      findAllEmissionPointByEstablishmentId({
        payload: {
          establishmentId: establishmentSelected.establishmentId,
        },
      });
    }
  }, [establishmentSelected]);

  return {
    isWebPlatform,
    useFormBillDocument,
    // loadingCatalogs,'
    allPaymentMethods,
    allIdentification,
    allClientTypes,
    allTransmitterByUserId,
    allEstablishmentByTransmitterId,
    allEmissionPointByEstablishmentId,
    allClientesByNameOrIdentification,
    isPendingAllClientesByNameOrIdentification,
    // clientData,
    currentsequential,
    emissionPointSelected,
    establishmentSelected,
    transmitterUserSelected,
    // isNewClient,
    // setIsNewClient,
    setTransmitterSelected,
    setEstablishmentSelected,
    setEmissionPointSelected,
    setCurrentsequential,
    searchClienteByText,
    // setClientData,
    handleSubmitBillDocumentData,
  };
};
