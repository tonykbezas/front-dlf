import { useQueryGetCatalogueByCode } from "@core/catalog-value/use-queries.hook.application";
import { CatalogTypeCodes } from "@constants/catalogs-type/catalogs-type.constant";
import { useAppState } from "@contexts/app-state.context";
import { useMutationFindAllEstablishmentsByTransmitterId } from "@core/establishment/use-queries.hook.application";
import { useMutationFindEmissionPointByEstablishmentId } from "@core/emission-point/use-queries.hook.application";
import { useMutationSearchClientByTextSearch } from "@core/client/use-queries.hook.application";
import { _globalToastRef } from "@contexts/toast.context";
import { useMemo } from "react";
import { useQueryFindAllTransmitterByUserId } from "@core/transmitter/use-queries.hook.application";

export const useElectronicDocumentQueries = () => {
  const { userData } = useAppState();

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

  // const {
  //   data: electronicDocumentsData,
  //   isPending: isPendingSaveElectronicDocuments,
  //   mutateAsync: saveElectronicDocumentsAsync,
  // } = useMutationSaveElectronicDocuments({});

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

  const loadingAllElectronicDocumentCatalogs = useMemo(
    () =>
      isPendingAllIdentificationType ||
      isPendingAllCurrencyTypes ||
      isPendingAllPaymentMethods ||
      isPendingAllClientTypes ||
      isPendingAllTransmitterByUserId ||
      isPendingAllElectronicDocumentTypes,
    [
      isPendingAllIdentificationType,
      isPendingAllCurrencyTypes,
      isPendingAllClientTypes,
      isPendingAllPaymentMethods,
      isPendingAllTransmitterByUserId,
      isPendingAllElectronicDocumentTypes,
    ]
  );

  return {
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
    loadingAllElectronicDocumentCatalogs, 
    findEstablishmentByTransmitterSelected,
    findEmissionPointByEstablihsmentSelected,
    searchClienteByText,
  };
};
